import { v, steel, slate, iron, brass, cream, curb, concrete, pad, random } from './kit.js';

function bushing(b, x, y, z, h, scale = 1) {
  const radius = 0.126 * scale;
  for (let j = 0; j < 5; j++)
    b.cyl(radius * 0.83, radius, h * 0.086, x, y + h * (0.08 + 0.17 * j), z, 0xa76343, 8);
  b.cyl(radius * 0.57, radius * 0.6, 0.11, x, y + h - 0.036, z, brass, 8);
}

export function yard({ stone, metal, trim, enamel }, w, d, house) {
  pad(stone, 0, 0.075, 0, w + 0.47, d + 0.47, 0.34, 0xafa99c);
  for (const side of [-1, 1]) {
    stone.box(w, 0.115, 0.14, 0, 0.067, (side * d) / 2, curb);
    stone.box(0.14, 0.115, d, (side * w) / 2, 0.067, 0, curb);
  }
  // 地沟盖板、设备基础与门架加劲杆。
  for (let i = -4; i <= 4; i++) stone.box(w * 0.097, 0.057, 0.49, i * w * 0.1, 0.075, 0.175 * d, curb);
  for (const z of [-0.3 * d, 0.08 * d]) {
    for (const end of [-1, 1]) {
      const x = end * w * 0.39;
      stone.box(0.85, 0.2, 0.59, x, 0.08, z, concrete);
      metal.box(0.72, 0.079, 0.4, x, 0.27, z, iron);
    }
    for (let i = 0; i < 6; i++) {
      const x = (i - 3) * w * 0.13;
      trim.beam(v(x + w * 0.065, 3.88, z), v(x + w * 0.13, 3.6, z), 0.062, iron);
    }
  }
  for (const x of [-1.7, 1.7]) {
    const z = d * 0.3;
    stone.box(2.95, 0.12, 1.94, x, 0.07, z, concrete);
    enamel.box(1.74, 0.116, 1.22, x, 1.397, z, 0x7992a8);
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++) metal.box(0.064, 0.98, 0.87, x + s * (0.9 + 0.095 * i), 0.277, z, 0xafbdc1);
      for (const y of [0.3, 1.19]) metal.box(2.58, 0.052, 0.061, x, y, z + s * 0.436, iron);
      trim.rod(v(x + s * 0.57, 1.65, z - 0.27), v(x + s * 0.57, 1.25, z - 0.27), 0.055, steel);
    }
    for (const i of [-1, 0, 1]) {
      bushing(trim, x + i * 0.47, 1.44, z + 0.258, 0.77);
      const end = v(x + i * 0.47, 2.34, z - 0.24);
      trim.rod(v(x + i * 0.47, 2.21, z + 0.258), end, 0.029, brass, 6);
      trim.rod(end, v(x + i * 0.47, 1.87, -0.11 * d + i * 0.42), 0.022, iron, 5);
    }
    enamel.box(0.64, 0.39, 0.17, x, 0.66, z + 0.53, 0x4d6881);
    trim.box(0.35, 0.145, 0.02, x, 0.79, z + 0.625, cream);
  }
  for (let i = 0; i < 4; i++) {
    const x = (-0.33 + i * 0.22) * w;
    stone.box(0.55, 0.24, 1.45, x, 0.06, -0.11 * d, concrete);
    for (const shift of [-0.42, 0, 0.42]) bushing(trim, x, 0.35, -0.11 * d + shift, 1.52);
  }
  for (const side of [-1, 1]) {
    const x = side * w * 0.435;
    enamel.box(0.52, 0.76, 0.56, x, 0.1, d * 0.19, 0x95a7a9);
    metal.box(0.58, 0.065, 0.62, x, 0.86, d * 0.19, iron);
    trim.box(0.24, 0.09, 0.036, x, 0.63, d * 0.19 + 0.287, brass);
  }
  if (house) {
    metal.box(2.17, 0.09, 1.56, w * 0.34, 1.14, d * 0.32, iron);
    enamel.box(0.74, 0.38, 0.06, w * 0.34 + 0.29, 0.42, d * 0.32 + 0.653, slate);
  }
}

// 端部线夹使用线路自身方向和高度。运动的导线及原有相色仍归实验控制。
function terminals(parts, world, line, i) {
  const { stone, metal, trim, enamel } = parts;
  const path = line.opts.path,
    [x, z] = path[i];
  const [ax, az] = path[Math.max(i - 1, 0)],
    [bx, bz] = path[Math.min(i + 1, path.length - 1)];
  const a = Math.atan2(bx - ax, bz - az),
    y = world.on([x, z]).y;
  const at = (u, h) => v(x + u * Math.cos(a), y + h, z - u * Math.sin(a));
  const h = line.spine[i].y - y,
    span = line.opts.kind === 'k110' ? 0.82 : 1.14;
  for (const sign of [-1, 1]) {
    const foot = at(sign * 1.48, 0);
    stone.box(0.6, 0.45, 0.6, foot.x, y - 0.19, foot.z, concrete, a);
    metal.beam(foot, at(sign * 1.48, h + 0.48), 0.14, iron);
    metal.beam(at(sign * 1.48, h - 0.33), at(sign * 0.99, h + 0.48), 0.093, steel);
    metal.beam(at(sign * 1.48, h + 0.48), at(sign * span * 0.5, h + 1.1), 0.071, steel);
  }
  metal.beam(at(-1.6, h + 0.48), at(1.6, h + 0.48), 0.143, iron);
  for (const u of [-span, 0, span]) {
    const p = at(u, h);
    enamel.cyl(0.072, 0.072, 0.47, p.x, p.y, p.z, 0x94503a, 7);
    bushing(trim, p.x, p.y, p.z, 0.46);
  }
}

export function crossing(parts, world) {
  const { stone, metal, trim } = parts;
  const line = world.lines.get('plant-town');
  const path = line.opts.path;
  const north = world.lines.get('s5-town');
  terminals(parts, world, north, north.opts.path.length - 1);
  terminals(parts, world, world.lines.get('plant-s5'), 0);
  terminals(parts, world, line, 0);
  terminals(parts, world, line, path.length - 1);
  // 配电出线的三根导线与现有线路端点对齐。
  const feeder = world.lines.get('town-factory');
  const [a, b] = feeder.spine;
  const angle = Math.atan2(b.x - a.x, b.z - a.z);
  const ground = world.on([a.x, a.z]).y;
  stone.box(0.47, 0.28, 0.47, a.x, ground, a.z, curb, angle);
  metal.cyl(0.084, 0.134, a.y - ground - 0.24, a.x, ground, a.z, iron, 9);
  metal.box(1.16, 0.091, 0.13, a.x, a.y - 0.28, a.z, steel, angle);
  for (const u of [-0.39, 0, 0.39]) {
    const x = a.x + u * Math.cos(angle),
      z = a.z - u * Math.sin(angle);
    parts.enamel.cyl(0.063, 0.08, 0.235, x, a.y - 0.21, z, 0x905235, 7);
    trim.cyl(0.082, 0.082, 0.047, x, a.y - 0.028, z, brass, 7);
  }
  for (let i = 1; i < path.length - 1; i++) {
    const [x, z] = path[i],
      [ax, az] = path[i - 1],
      [bx, bz] = path[i + 1];
    const a = Math.atan2(bx - ax, bz - az);
    const y = world.on([x, z]).y;
    const at = (u, h, d = 0) =>
      v(x + u * Math.cos(a) + d * Math.sin(a), y + h, z - u * Math.sin(a) + d * Math.cos(a));
    // 河中塔基向下扎入河床，基础顶面略高于水面。
    const cap = Math.max(-0.33, y + 0.06);
    if (y < -0.55) stone.box(2.31, cap - y + 0.23, 2.31, x, y - 0.23, z, 0x9e9c91, a);
    for (const s of [-1, 1])
      for (const k of [-1, 1]) {
        const p = at(0.775 * s, 0, 0.775 * k);
        stone.box(0.59, 0.54, 0.59, p.x, cap - 0.31, p.z, curb, a);
        metal.box(0.43, 0.105, 0.43, p.x, cap + 0.23, p.z, iron, a);
        metal.beam(p, at(s * 0.3, 4.6, k * 0.3), 0.098, 0x879dab);
      }
    for (const [h, w] of [
      [1.52, 1.23],
      [3.06, 0.92],
      [4.6, 0.64],
    ]) {
      metal.box(w, 0.062, w, x, y + h, z, slate, a);
    }
    for (const [dx, h] of [
      [-1.45, 5.58],
      [-1.9, 4.28],
      [1.9, 4.28],
    ]) {
      const p = at(dx, h);
      bushing(trim, p.x, p.y, p.z, 0.62, 0.97);
    }
  }
}

export function road({ stone, metal, trim, enamel }, world) {
  // 读取已铺好的首条车道顶点，连弯道、上坡与桥拱都保持一致。
  const road = world.root.children.find((o) => o.userData.curve);
  const pos = road.geometry.attributes.position;
  const rows = [];
  for (let i = 0; i < pos.count; i += 2) {
    const left = v().fromBufferAttribute(pos, i),
      right = v().fromBufferAttribute(pos, i + 1);
    if (left.x > -0.1) break;
    rows.push({ left, right, mid: left.clone().lerp(right, 0.5) });
  }
  function lane(row, offset, dy) {
    const p = row.left.clone().lerp(row.right, 0.5 + offset / 1.5);
    p.y += dy;
    return p;
  }
  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1],
      b = rows[i];
    if (a.mid.x < -118 || b.mid.x > -4) continue;
    const junction = Math.abs(a.mid.x + 30) < 1.63;
    for (const s of [-1, 1]) {
      if (!junction) {
        stone.beam(lane(a, s * 0.714, -0.009), lane(b, s * 0.714, -0.009), 0.089, 0xb9ad94);
        trim.beam(lane(a, s * 0.624, 0.02), lane(b, s * 0.624, 0.02), 0.043, cream);
      }
    }
    if (i % 2 && !junction) {
      const p = lane(a, 0, 0.014),
        q = lane(b, 0, 0.014);
      stone.beam(p.clone().lerp(q, 0.13), p.lerp(q, 0.86), 0.053, 0xe1d6bc);
    }
  }
  // 由河面标高找到两侧桥台，沿同一条弧长曲线布置立柱和连续扶手。
  const curve = road.userData.curve;
  const count = Math.round(curve.getLength() / 0.5);
  const point = (i) => curve.getPointAt(i / count);
  const low = [];
  for (let i = 0; i <= count; i++) {
    const p = point(i);
    if (p.x > -49) break;
    if (p.x > -72 && world.on([p.x, p.z]).y < 0.05) low.push(i);
  }
  if (!low.length) return;
  const first = low[0] - 4,
    last = low.at(-1) + 4;
  const height = (i) => world.on([point(i).x, point(i).z]).y;
  const y0 = height(first),
    y1 = height(last);
  for (const side of [-1, 1]) {
    let prev;
    for (let i = first; i <= last; i++) {
      const p = point(i),
        t = curve.getTangentAt(i / count),
        u = (i - first) / (last - first);
      p.x -= t.z * 1.134 * side;
      p.z += t.x * 1.134 * side;
      p.y = y0 + (y1 - y0) * u + 0.55 * Math.sin(Math.PI * u);
      const up = (pt, h) => v(pt.x, pt.y + h, pt.z);
      if (prev) {
        metal.beam(up(prev, 0.64), up(p, 0.64), 0.082, iron);
        trim.beam(up(prev, 0.45), up(p, 0.45), 0.044, steel);
        enamel.beam(up(prev, -0.25), up(p, -0.25), 0.17, 0x628189);
      }
      if (i % 2 === 0 || i === first || i === last) metal.box(0.08, 0.39, 0.08, p.x, p.y + 0.28, p.z, iron);
      if (i === first || i === last) {
        stone.box(0.31, 0.77, 0.32, p.x, p.y - 0.04, p.z, curb);
        metal.box(0.34, 0.081, 0.34, p.x, p.y + 0.73, p.z, brass);
      }
      prev = p;
    }
  }
}

export function banks({ stone, foliage, trim }, world) {
  // 河岸只覆盖样板区。以真实地形求水线，避开桥、车道及电站。
  const rand = random(326);
  for (const side of [-1, 1])
    for (let z = 25; z < 66; z += 0.49 + rand() * 0.6) {
      if ((z > 41.7 && z < 47.8) || rand() < 0.21) continue;
      let x = -63 + Math.max(0, z - 36) * 0.32;
      while (world.on([x, z]).y < -0.53 && x > -77 && x < -43) x += side * 0.15;
      for (let j = 0; j < 3; j++) {
        const size = 0.21 + rand() * 0.36,
          dx = x + side * (rand() - 0.45) * 0.6,
          dz = z + rand() * 0.76;
        stone.sphere(size, dx, world.on([dx, dz]).y - 0.035, dz, [0xb7aa94, 0x9c9685, 0xd1c6ab][j], 0.67, 5);
      }
      if (rand() < 0.58) {
        x += side * (0.94 + rand() * 0.74);
        const y = world.on([x, z]).y;
        if (x < -68.8 && z < 34) continue;
        foliage.sphere(0.48, x, y + 0.14, z, 0x80a559, 0.94, 6);
        foliage.sphere(0.33, x + 0.35, y + 0.13, z + 0.27, 0xb1c870, 0.93, 6);
        for (let k = 0; k < 5; k++) {
          trim.rod(
            v(x, y, z + 0.48),
            v(x + rand() - 0.5, y + 0.32 + rand() * 0.42, z + 0.64 + rand() * 0.4),
            0.043,
            0xa9b55c,
            4,
            0.008,
          );
        }
      }
    }
}
