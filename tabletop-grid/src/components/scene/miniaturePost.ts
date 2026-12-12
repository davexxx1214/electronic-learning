import * as THREE from 'three';

const screenVertex = /* glsl */ `
  out vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const depthFunctions = /* glsl */ `
  uniform sampler2D tDepth;
  uniform vec2 uClip;
  uniform vec2 uFrustum;

  float viewDistance(vec2 uv) {
    float d = sampleAt(tDepth, uv).x;
    return uClip.x * uClip.y / mix(uClip.y, uClip.x, d);
  }

  vec3 viewPoint(vec2 uv, float distance) {
    return vec3((uv * 2.0 - 1.0) * uFrustum, -1.0) * distance;
  }
`;

const occlusionFragment = /* glsl */ `
  in vec2 vUv;
  uniform vec2 uPixel;
  ${depthFunctions}

  void main() {
    float center = viewDistance(vUv);
    if (center > uClip.y * 0.95) {
      gl_FragColor = vec4(1.0);
      return;
    }
    vec2 dx = vec2(uPixel.x, 0.0);
    vec2 dy = vec2(0.0, uPixel.y);
    float r = viewDistance(vUv + dx), l = viewDistance(vUv - dx);
    float u = viewDistance(vUv + dy), d = viewDistance(vUv - dy);
    vec3 origin = viewPoint(vUv, center);
    vec3 tangent = abs(r - center) < abs(l - center)
      ? viewPoint(vUv + dx, r) - origin : origin - viewPoint(vUv - dx, l);
    vec3 bitangent = abs(u - center) < abs(d - center)
      ? viewPoint(vUv + dy, u) - origin : origin - viewPoint(vUv - dy, d);
    vec3 normal = normalize(cross(tangent, bitangent));

    const float radius = 0.22;
    float occlusion = 0.0;
    for (int i = 0; i < 12; ++i) {
      float ring = sqrt((float(i) + 1.0) / 12.0);
      float angle = float(i) * 2.39996;
      vec2 offset = vec2(cos(angle), sin(angle)) * ring * radius / (2.0 * center * uFrustum);
      vec2 uv = clamp(vUv + offset, vec2(0.0), vec2(1.0));
      vec3 delta = viewPoint(uv, viewDistance(uv)) - origin;
      float separation = length(delta);
      float vertical = dot(normal, delta);
      float facing = max(0.0, vertical - 0.009) / max(separation, 0.015);
      occlusion += facing * (1.0 - smoothstep(0.03, radius * 1.35, separation));
    }
    float shade = 1.0 - min(0.42, occlusion * 0.13);
    gl_FragColor = vec4(vec3(shade), 1.0);
  }
`;

const focusFunctions = /* glsl */ `
  uniform float uFocus;
  uniform float uSharpBand;
  uniform float uBlur;

  float blurAmount(float depth) {
    float outside = max(0.0, abs(depth - uFocus) - uSharpBand);
    return clamp(outside / max(depth * 0.18, 0.5), 0.0, 1.0) * uBlur;
  }
`;

const blurFragment = /* glsl */ `
  in vec2 vUv;
  uniform sampler2D tBeauty;
  uniform sampler2D tOcclusion;
  uniform vec2 uPixel;
  ${depthFunctions}
  ${focusFunctions}

  void main() {
    float distance = viewDistance(vUv);
    float blur = blurAmount(distance);
    vec3 color = sampleAt(tBeauty, vUv).rgb * sampleAt(tOcclusion, vUv).r;
    float weight = 1.0;
    if (blur > 0.015) {
      for (int i = 0; i < 16; ++i) {
        float angle = float(i) * 2.39996;
        float ring = sqrt((float(i) + 0.5) / 16.0);
        vec2 uv = clamp(vUv + vec2(cos(angle), sin(angle)) * uPixel * (8.0 * blur * ring), vec2(0.0), vec2(1.0));
        float sampleDepth = viewDistance(uv);
        // Keep sharply focused foreground silhouettes from bleeding into the background.
        float w = smoothstep(distance - max(0.25, distance * 0.085), distance - 0.04, sampleDepth);
        color += sampleAt(tBeauty, uv).rgb * sampleAt(tOcclusion, uv).r * w;
        weight += w;
      }
    }
    gl_FragColor = vec4(color / weight, 1.0);
  }
`;

const compositeFragment = /* glsl */ `
  in vec2 vUv;
  uniform sampler2D tBeauty;
  uniform sampler2D tOcclusion;
  uniform sampler2D tBlurred;
  uniform vec2 uHalfPixel;
  ${depthFunctions}
  ${focusFunctions}

  void main() {
    vec2 h = uHalfPixel * 0.38;
    float ao = (sampleAt(tOcclusion, vUv + vec2(h.x, h.y)).r
      + sampleAt(tOcclusion, vUv + vec2(-h.x, h.y)).r
      + sampleAt(tOcclusion, vUv + vec2(h.x, -h.y)).r
      + sampleAt(tOcclusion, vUv - h).r) * 0.25;
    float blur = smoothstep(0.03, 0.82, blurAmount(viewDistance(vUv)));
    vec3 sharp = sampleAt(tBeauty, vUv).rgb * ao;
    vec3 color = mix(sharp, sampleAt(tBlurred, vUv).rgb, blur);
    vec2 edge = vUv - 0.5;
    color *= 1.0 - 0.18 * smoothstep(0.27, 0.72, length(edge * vec2(0.9, 1.1)));
    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createMiniaturePost(renderer: THREE.WebGLRenderer) {
  if (!renderer.extensions.has('EXT_color_buffer_float')) return null;

  const depth = new THREE.DepthTexture(1, 1, THREE.UnsignedIntType);
  const beauty = new THREE.WebGLRenderTarget(1, 1, {
    type: THREE.HalfFloatType,
    depthTexture: depth,
    samples: Math.min(2, renderer.capabilities.maxSamples),
  });
  const occlusion = new THREE.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const blurred = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false });
  const fullPixel = new THREE.Vector2();
  const halfPixel = new THREE.Vector2();
  const clip = new THREE.Vector2();
  const frustum = new THREE.Vector2();
  const depthUniforms = { tDepth: { value: depth }, uClip: { value: clip }, uFrustum: { value: frustum } };
  const colorUniforms = { tBeauty: { value: beauty.texture }, tOcclusion: { value: occlusion.texture } };
  const focusUniforms = { uFocus: { value: 17 }, uSharpBand: { value: 2.45 }, uBlur: { value: 1 } };
  const pass = (fragmentShader: string, uniforms: { [key: string]: THREE.IUniform }, toneMapped = false) => (
    new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: screenVertex,
      fragmentShader: /* glsl */ `
        out vec4 outputColor;
        #define gl_FragColor outputColor
        vec4 sampleAt(sampler2D image, vec2 uv) { return textureLod(image, uv, 0.0); }
        ${fragmentShader}
      `, uniforms,
      depthTest: false, depthWrite: false, toneMapped })
  );
  const aoPass = pass(occlusionFragment, { ...depthUniforms, uPixel: { value: fullPixel } });
  const blurPass = pass(blurFragment, { ...depthUniforms, ...colorUniforms, ...focusUniforms, uPixel: { value: halfPixel } });
  const compositePass = pass(compositeFragment, {
    ...depthUniforms, ...colorUniforms, ...focusUniforms,
    tBlurred: { value: blurred.texture }, uHalfPixel: { value: halfPixel },
  }, true);

  const overlay = new THREE.Scene();
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), aoPass);
  quad.frustumCulled = false;
  overlay.add(quad);
  const screenCamera = new THREE.Camera();
  const runPass = (material: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget | null) => {
    quad.material = material;
    renderer.setRenderTarget(target);
    renderer.render(overlay, screenCamera);
  };

  return {
    resize(width: number, height: number) {
      const scale = Math.min(1, 1500 / width, 980 / height);
      const w = Math.max(2, Math.round(width * scale));
      const h = Math.max(2, Math.round(height * scale));
      const hw = Math.ceil(w / 2);
      const hh = Math.ceil(h / 2);
      beauty.setSize(w, h);
      occlusion.setSize(hw, hh);
      blurred.setSize(hw, hh);
      fullPixel.set(1 / w, 1 / h);
      halfPixel.set(1 / hw, 1 / hh);
    },
    render(scene: THREE.Scene, camera: THREE.PerspectiveCamera, focus: number, blur: number) {
      clip.set(camera.near, camera.far);
      const halfAngle = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
      frustum.set(halfAngle * camera.aspect, halfAngle);
      focusUniforms.uFocus.value = focus;
      focusUniforms.uBlur.value = blur;
      renderer.setRenderTarget(beauty);
      renderer.render(scene, camera);
      runPass(aoPass, occlusion);
      runPass(blurPass, blurred);
      runPass(compositePass, null);
    },
    dispose() {
      beauty.dispose();
      depth.dispose();
      occlusion.dispose();
      blurred.dispose();
      aoPass.dispose();
      blurPass.dispose();
      compositePass.dispose();
      quad.geometry.dispose();
    },
  };
}
