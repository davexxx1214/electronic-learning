// 仅克隆用到的表面材质，保留原本的地形云影、天气颜色和动态蒸汽实例。
export function surfaces(world, stage) {
  const changes = [];
  function surface(mesh, name, change) {
    const original = mesh.material,
      material = original.clone();
    material.customProgramCacheKey = () => 'showcase-' + name;
    change(material, original);
    changes.push((on) => {
      mesh.material = on ? material : original;
    });
    return material;
  }

  surface(world.steam.mesh, 'steam', (mat) => {
    mat.opacity = 0.175;
    mat.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
        float face = max(0.0,dot(normal,normalize(vViewPosition)));
        diffuseColor.a *= smoothstep(.12,.99,face) * face;
        #include <opaque_fragment>`,
      );
    };
  });

  const river = world.terrain.group.children[4].children[0];
  const originalWater = river.material,
    clock = { value: 0 },
    drift = { value: 1 };
  const water = surface(river, 'water', (mat) => {
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uFlowClock = clock;
      shader.uniforms.uDrift = drift;
      shader.vertexShader =
        'varying vec2 vRiver;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\n vRiver = position.xz;',
        );
      shader.fragmentShader =
        'varying vec2 vRiver; uniform float uFlowClock, uDrift;\n' +
        shader.fragmentShader.replace(
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
          float reach = smoothstep(15.,29.,vRiver.y) * uDrift;
          vec2 p = vRiver * vec2(1.35,6.2);
          float t = uFlowClock;
          vec2 wave = vec2(sin(p.y + sin(p.x*1.5) - t),cos(p.x + 0.8*sin(p.y*1.5 - t*1.3)));
          wave += .5 * vec2(cos(1.7*p.y + 2.4*p.x-t),sin(1.3*p.x - p.y + t));
          float falloff = 1.0 - smoothstep(.32,2.,fwidth(p.y));
          normal = normalize(normal + mat3(viewMatrix) * vec3(wave.y,0.,wave.x) * .041 * reach * falloff);
          diffuseColor.rgb *= mix(vec3(1.),vec3(.58,.68,.76) * (1. + .09*wave.x*falloff),reach);`,
        );
    };
  });
  surface(world.terrain.ground, 'meadow', (mat, source) => {
    mat.onBeforeCompile = (shader) => {
      source.onBeforeCompile(shader);
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <roughnessmap_fragment>',
        `
        vec2 here=vWorldP.xz;
        float valley = smoothstep(15.,30.,here.y) * (1.-smoothstep(-23.,5.,here.x));
        float grass = smoothstep(.01,.07,diffuseColor.g-diffuseColor.r);
        float grain = cHash(floor(here*34.0))-.5;
        float scale = 1.-smoothstep(.03,.13,length(fwidth(here)));
        vec3 turf = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb,vec3(.24,.6,.16))),.15);
        diffuseColor.rgb=mix(diffuseColor.rgb, turf * (.81 + .25*grain*scale), valley*grass);
        #include <roughnessmap_fragment>`,
      );
    };
  });
  // 原动设备同一根轴上的铜绕组与钢叶片按顶点着色，保留底部相位标记。
  const rotor = world.turbo.rotor.children[0];
  surface(rotor, 'rotor', (mat) => {
    mat.roughness = 0.28;
    mat.metalness = 0.64;
    mat.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader.replace(
        '#include <color_vertex>',
        `
        #include <color_vertex>
        if (position.x>.32 && position.x<3.59 && vColor.r>vColor.g*1.8 && vColor.b<.04)
          vColor.rgb=mix(vColor.rgb,vec3(.92,.325,.102),vColor.r<.16?.12:.52);`,
      );
    };
  });
  return {
    toggle: (on) => changes.forEach((change) => change(on)),
    tick(dt) {
      if (!stage.reducedMotion && river.material === water) clock.value += dt * 0.98;
    },
    season(id) {
      drift.value = id === 'winter' ? 0 : 1;
      water.color.copy(originalWater.color);
      water.roughness = id === 'winter' ? 0.36 : 0.27;
    },
  };
}
