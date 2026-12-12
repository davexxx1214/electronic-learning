import { Batch, Surface, Group, Geometry, finish, shared } from './kit.js';
import { plant, turbine, towers } from './plant.js';
import { crossing, yard, road, banks } from './river.js';
import { town } from './town.js';
import { surfaces } from './surfaces.js';

// 仅替换两座冷却塔和旧镇。共享原顶点缓冲，四季模块仍在原 attribute 上更新。
// 原网格没有场景节点可逐栋隐藏，用三角形重心选择，避开相邻变电站和桥面。
function retainedBuildings(source) {
  const p = source.geometry.attributes.position,
    indices = [];
  for (let i = 0; i < p.count; i += 3) {
    const x = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3;
    const z = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3;
    if (x > -34 && x < -4 && z > 42 && z < 72) continue;
    if (x < -91 && z > 36 && towers.some(([dx, dz]) => (x + 92 - dx) ** 2 + (z - 34 - dz) ** 2 < 3.54 ** 2))
      continue;
    indices.push(i, i + 1, i + 2);
  }
  const geometry = new Geometry();
  for (const [key, attr] of Object.entries(source.geometry.attributes)) geometry.setAttribute(key, attr);
  geometry.setIndex(indices);
  const retained = source.clone(false);
  retained.geometry = geometry;
  return retained;
}

const materials = {
  // 粗糙度、金属度、颗粒幅度、积雪权重
  stone: [0.92, 0, 0.24, 0.63],
  metal: [0.32, 0.52, 0, 0.23],
  enamel: [0.55, 0.08, 0.08, 0.41],
  roof: [0.73, 0.07, 0.16, 0.98],
  foliage: [0.95, 0, 0.24, 0.88],
  trim: [0.42, 0.18, 0, 0.25],
};

function build(world) {
  const batches = () => Object.fromEntries(Object.keys(materials).map((k) => [k, new Batch()]));
  const merged = batches(),
    windows = world.windows.town.materials.map(() => new Batch());
  const place = (fn, x, z, angle = 0) => {
    const local = batches(),
      y = world.on([x, z]).y;
    fn(local);
    const matrix = local.stone.at(x, y, z, angle);
    for (const [key, part] of Object.entries(local)) merged[key].merge(part, matrix);
  };
  place(plant, -92, 34);
  place((p) => yard(p, 8.5, 8, false), -73, 29, Math.PI / 2);
  place((p) => yard(p, 9.5, 8, true), -40, 40);
  place((p) => town(p, windows), -19, 57);
  crossing(merged, world);
  road(merged, world);
  banks(merged, world);
  const group = new Group(),
    frost = [];
  group.name = 'grid-showcase';
  for (const [key, batch] of Object.entries(merged)) {
    const [roughness, metalness, grain, weight] = materials[key];
    const uniform = { value: 0 };
    const mat = finish(new Surface({ roughness, metalness, vertexColors: true }), grain, uniform, key);
    const mesh = batch.mesh(mat, key !== 'trim');
    mesh.name = key;
    group.add(mesh);
    frost.push((snow) => {
      uniform.value = snow ? weight : 0;
    });
  }
  const windowsGroup = new Group();
  windowsGroup.name = 'town-windows';
  windowsGroup.position.copy(world.on([-19, 57]));
  windows.forEach((batch, i) => windowsGroup.add(batch.mesh(world.windows.town.materials[i], false)));
  group.add(windowsGroup);
  const machine = batches();
  turbine(machine);
  const frame = machine.metal.mesh(group.getObjectByName('metal').material);
  frame.add(machine.trim.mesh(group.getObjectByName('trim').material, false));
  frame.name = 'machine-trim';
  return { group, frame, frost };
}

export function install({ world, stage }) {
  const original = world.root.children.find(
    (mesh) =>
      mesh.isMesh &&
      !mesh.isInstancedMesh &&
      !mesh.geometry.index &&
      mesh.material === shared.paint,
  );
  const windows = world.root.children.find((o) => o.userData.district === 'town');
  if (!original || !windows || !world.lines.has('plant-town') || world.windows.town.materials.length !== 4)
    throw Error('样板区与当前场景版本不匹配');
  const { group, frame, frost } = build(world);
  const surface = surfaces(world, stage);
  group.add(retainedBuildings(original));
  world.root.add(group);
  const machine = world.turbo.group,
    anchor = machine.position.clone();
  machine.add(frame);
  const detail = group.getObjectByName('trim');
  const level = () => {
    detail.visible = stage.tier !== 'low' && stage.view.dist * stage.orbit.zoom < 230;
  };
  level();
  stage.onUpdate((dt) => {
    level();
    surface.tick(dt);
  });
  const setSeason = (id) => {
    surface.season(id);
    group.getObjectByName('foliage').material.color.setHex(
      { spring: 0xffffff, summer: 0xace1ce, autumn: 0xffb36f, winter: 0x7198b4 }[id],
    );
    frost.forEach((update) => update(id === 'winter'));
  };
  const toggle = (on) => {
    group.visible = frame.visible = on;
    surface.toggle(on);
    original.visible = windows.visible = !on;
    machine.position.copy(anchor);
    if (on) {
      // 让开车道和第二座塔脚。现有转轴仍是本组的子节点。
      machine.position.x += 1.58;
      machine.position.z -= 0.91;
    }
  };
  toggle(true);
  return { toggle, setSeason };
}
