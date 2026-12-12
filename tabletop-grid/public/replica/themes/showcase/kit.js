// 与正式入口共用同一份 Three.js、几何合批器和颜色空间，避免载入另一套渲染器。
// 源站更新时仅在这里核对构建版本与导出。合批器的 box / cyl 坐标指底部中心。
export {
  m as Batch,
  g as shared,
  h as v,
  p as random,
  it as Group,
  D as Geometry,
  Ct as Surface,
  z as Cylinder,
} from '../../assets/instruments-CtTYBAR1.js';

export const steel = 0xb6c3ca,
  iron = 0x687888,
  slate = 0x526071,
  brass = 0xe7b069;
export const cream = 0xf2e6ce,
  curb = 0xddd7c8,
  concrete = 0xb8b4a9;
export const tau = Math.PI * 2;

// 材质按表面用途合并。用模型空间颗粒表现微缩水泥和铺装，远景淡出以防闪烁。
export function finish(material, grain, snow, kind) {
  material.customProgramCacheKey = () => 'grid-finish-' + kind;
  const tiles =
    kind === 'roof'
      ? `
    float roofSlope = 1.0 - smoothstep(.86,.99,vUp);
    vec2 tiles = vModel.xz * vec2(27.,35.);
    float band = smoothstep(.66,1.,cos(tiles.y));
    float ridge = cos(tiles.x+step(0.,sin(.5*tiles.y))*1.57);
    diffuseColor.rgb *= 1. + detail * roofSlope * (.058*ridge-.2*band);
  `
      : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uFrost = snow;
    shader.vertexShader =
      'varying vec3 vModel; varying float vUp;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n vModel = position; vUp = normal.y;',
      );
    shader.fragmentShader =
      'varying vec3 vModel; varying float vUp; uniform float uFrost;\n' +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec3 seed = fract(floor(vModel * 25.0) * vec3(0.1031, 0.1030, 0.0973));
        seed += dot(seed, seed.yzx + 33.33);
        float noise = fract((seed.x + seed.y) * seed.z) - 0.5;
        float detail = 1.0 - smoothstep(.025, .15, length(fwidth(vModel)));
        ${tiles}
        diffuseColor.rgb *= 1.0 + noise * ${grain.toFixed(2)} * detail;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.81,.89,1.0),
          uFrost * smoothstep(.42,.77,vUp));`,
      );
  };
  return material;
}

// 竖边倒角的薄基座，截角轮廓比在每个小件上细分更经济。
export function pad(b, x, y, z, w, d, height, color, cut = 0.26) {
  const halfW = w / 2,
    halfD = d / 2;
  b.box(w, height, d - cut * 2, x, y - height, z, color);
  for (const sign of [-1, 1]) {
    b.box(w - cut * 2, height, cut, x, y - height, z + sign * (halfD - cut / 2), color);
    for (const end of [-1, 1]) {
      b.box(
        cut * Math.SQRT2,
        height - 0.004,
        cut * Math.SQRT2,
        x + end * (halfW - cut),
        y - height + 0.002,
        z + sign * (halfD - cut),
        color,
        Math.PI / 4,
      );
    }
  }
}
