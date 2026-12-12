import { Cylinder, v, steel, iron, slate, brass, cream, concrete, curb, tau, pad } from './kit.js';

export const towers = [
  [-11, 6.5],
  [-3.4, 8.6],
];

function coolingTower({ stone, metal, trim }, x, z) {
  // 塔身在 0.98 处收口，留下通透的进风带。内外两面分别建模。
  const radius = (h) => 1.94 + 1.25 * ((6.6 - h) / 5.62) ** 2;
  const wall = Array.from({ length: 29 }, (_, i) => {
    const y = 0.98 + (i * 8.02) / 28;
    return [radius(y), y];
  });
  stone.lathe(wall, x, 0, z, 0xe8dfcd, 48);
  stone.lathe(wall.map(([r, y]) => [r - 0.17, y]).reverse(), x, 0, z, 0xb1a89a, 48);
  stone.lathe(
    [
      [radius(9) - 0.17, 8.92],
      [radius(9) - 0.23, 9.03],
      [radius(9) - 0.17, 9.12],
      [radius(9) + 0.04, 9.12],
      [radius(9) + 0.11, 9.04],
      [radius(9) + 0.09, 8.91],
      [radius(9), 8.87],
    ].reverse(),
    x,
    0,
    z,
    0xf0e5d1,
    48,
  );
  stone.cyl(3.44, 3.48, 0.16, x, 0.08, z, concrete, 48);
  stone.cyl(2.98, 3.08, 0.05, x, 0.24, z, 0x62787a, 36);
  stone.cyl(3.18, 3.29, 0.16, x, 0.9, z, curb, 48);
  for (let i = 0; i < 16; i++) {
    const point = (a, h, r) => v(x + Math.sin((a * tau) / 16) * r, h, z + Math.cos((a * tau) / 16) * r);
    const foot = point(i, 0.27, 3.29);
    stone.cyl(0.18, 0.21, 0.17, foot.x, 0.24, foot.z, curb, 8);
    for (const side of [-1, 1]) metal.rod(foot, point(i + side * 0.53, 0.97, 3.146), 0.078, steel, 7);
  }
  for (const y of [1.15, 2.45, 3.75, 5.05, 6.35, 7.65, 8.84]) {
    const r = radius(y);
    trim.lathe(
      [
        [r + 0.013, y - 0.024],
        [r + 0.023, y],
        [r + 0.012, y + 0.025],
      ],
      x,
      0,
      z,
      0xcabfae,
      48,
    );
  }
}

function vent(m, x, y, z, r) {
  m.cyl(r, r * 1.24, 0.12, x, y, z, iron);
  m.cyl(r * 0.77, r * 0.77, 0.33, x, y + 0.06, z, steel);
  m.cyl(r * 0.84, r * 0.84, 0.11, x, y + 0.31, z, slate);
  m.cyl(r * 0.55, r * 1.32, 0.12, x, y + 0.42, z, 0xd1d9d9);
}

function turbineHall({ metal, trim, enamel }) {
  // 拱肋沿原厂房半圆屋顶布置，不覆盖独立点亮的窗片。
  for (let i = 0; i <= 12; i++) {
    const x = 0.46 + i * 1.006;
    const arch = new Cylinder(2.934, 2.934, i % 12 ? 0.057 : 0.14, 24, 1, true, 0, Math.PI);
    metal.add(arch, i % 12 ? 0x9baebf : steel, metal.at(x, 4.1, -3.4, 0, 0, Math.PI / 2));
  }
  for (const x of [2.5, 6.5, 10.5]) vent(metal, x, 6.96, -3.4, 0.31);
  for (const side of [-1, 1]) {
    const z = -3.4 + side * 2.84;
    for (const y of [0.19, 1.74, 2.12, 3.7, 4.08]) metal.box(12.14, 0.095, 0.13, 6.5, y, z, iron);
    for (let i = 0; i <= 8; i++) {
      const x = 6.5 + (i - 4) * 1.32;
      trim.box(0.095, 3.94, 0.14, x, 0.14, z, curb);
      for (const y of [1.18, 3.16]) trim.box(1.25, 0.047, 0.055, x + 0.33, y, z, iron);
    }
    for (let i = 0; i < 16; i++) {
      const x = 6.5 + (i - 7.5) * 0.66;
      for (const y of [0.69, 2.66]) {
        trim.box(0.57, 0.075, 0.12, x, y, z, cream);
        trim.box(0.044, 0.96, 0.06, x, y, z, slate);
      }
    }
    for (const x of [0.56, 12.44]) metal.box(0.16, 4.32, 0.19, x, 0.06, z, steel);
  }
  // 两条保温管线与支架。
  for (const [i, h] of [1, 0.58].entries()) {
    const z = 1.25 + i * 0.39;
    const points = [
      v(0.72, h, -0.7),
      v(0.72, h, z - 0.2),
      v(0.92, h, z),
      v(5.9, h, z),
      v(6.1, h, z - 0.2),
      v(6.1, h, -0.7),
    ];
    for (let j = 1; j < points.length; j++) metal.rod(points[j - 1], points[j], 0.147, steel, 12);
    for (const x of [1.24, 3.45, 5.5]) trim.rod(v(x - 0.055, h, z), v(x + 0.055, h, z), 0.176, iron, 10);
  }
  for (const x of [1.24, 3.45, 5.5]) metal.box(0.12, 0.86, 0.15, x, 0.06, 1.25, slate);
  // 锅炉房的竖向加强筋、百叶、檐口和顶部通风帽。
  metal.box(7.86, 0.16, 6.84, -3, 9.97, -3, steel);
  for (const x of [-5.5, -3, -0.5]) vent(metal, x, 10.13, -2.4, 0.42);
  for (const x of [-6.6, -4.8, -3, -1.2, 0.6]) metal.box(0.13, 9.38, 0.15, x, 0.15, 0.3, iron);
  for (const x of [-5.72, -3.9, -2.1, -0.28]) {
    enamel.box(1.32, 1.04, 0.13, x, 8.23, 0.31, slate);
    for (let i = 0; i < 5; i++) trim.box(1.34, 0.07, 0.2, x, 8.27 + i * 0.2, 0.36, steel);
  }
  // 输煤廊道。原来的承重梁保留在封闭罩壳中间。
  const rail = (t, dy, dz) => v(9.5 - 10.5 * t, 1.5 + 6.7 * t + dy, 5.8 - 7 * t + dz);
  for (const side of [-1, 1]) {
    metal.beam(rail(0, 0.29, side * 0.31), rail(1, 0.29, side * 0.31), 0.11, steel);
    metal.beam(rail(0, -0.28, side * 0.31), rail(1, -0.28, side * 0.31), 0.11, iron);
    for (let i = 0; i < 12; i++) {
      const q = i % 2 ? 0.28 : -0.28;
      trim.beam(rail(i / 12, q, side * 0.31), rail((i + 1) / 12, -q, side * 0.31), 0.075, steel);
    }
  }
}

// 一座独立批次，原点沿用原厂房坐标。保留原动画、烟囱和动力装置。
export function plant(parts) {
  const { stone, metal, trim, enamel } = parts;
  pad(stone, -0.15, 0.09, 1.67, 30, 21.8, 0.46, 0xc4c2b7, 1.15);
  for (let i = -12; i <= 12; i += 3) stone.box(0.032, 0.012, 21.72, i, 0.09, 1.67, 0xa5a295);
  for (let i = -6; i <= 12; i += 3) stone.box(29.4, 0.013, 0.033, -0.15, 0.09, i, 0xa5a295);
  for (const [x, z] of towers) coolingTower(parts, x, z);
  turbineHall(parts);
  // 烟囱顶部的压圈和检修平台。
  for (const h of [5, 10, 12.82, 16.95]) {
    const r = h > 14 ? 0.58 : 0.95 - h * 0.025;
    metal.cyl(r + 0.105, r + 0.105, 0.115, -9.5, h, -6, steel, 24);
    if (h === 12.82) {
      metal.cyl(1.04, 1.04, 0.12, -9.5, h, -6, iron, 24);
      trim.ring(1, 0.036, -9.5, h + 0.49, -6, brass);
      for (let i = 0; i < 10; i++)
        trim.cyl(
          0.025,
          0.025,
          0.4,
          -9.5 + Math.cos((i * tau) / 10),
          h + 0.1,
          -6 + Math.sin((i * tau) / 10),
          iron,
          5,
        );
    }
  }
  enamel.cyl(0.52, 0.52, 0.025, -9.5, 17.2, -6, 0x343942, 24);
  for (const h of [0.16, 1.55]) metal.cyl(1.16, 1.16, 0.09, 1.5, h, 4.2, iron, 24);
  metal.cyl(0.16, 0.16, 0.22, 1.5, 2.06, 4.2, steel, 10);
  vent(metal, 13.65, 2.39, 4.3, 0.21);
  for (const x of [12.55, 14.4]) trim.box(0.115, 2.24, 0.15, x, 0.12, 5.72 - (x - 13.5) * 0.15, iron, 0.15);
  // 检修库门及门楣。
  enamel.box(1.75, 1.56, 0.24, -3, 0.13, 0.32, slate);
  for (let i = 0; i < 6; i++) trim.box(1.67, 0.068, 0.12, -3, 0.29 + i * 0.23, 0.46, steel);
  metal.box(2, 0.11, 0.7, -3, 1.73, 0.48, iron);
  for (const x of [-6.34, -5.97]) {
    metal.cyl(0.102, 0.102, 8.9, x, 0.14, 0.59, steel, 10);
    metal.rod(v(x, 9.04, 0.59), v(x, 9.04, 0.16), 0.102, steel, 10);
    for (const y of [1.4, 3.65, 5.9, 8.15]) trim.cyl(0.132, 0.132, 0.093, x, y, 0.59, iron, 8);
  }
}

export function turbine({ metal, trim }) {
  // 随原机座移动，铜色转子由原实验驱动。
  for (const side of [-1, 1]) {
    metal.box(10.57, 0.045, 0.04, 0, 0.36, side * 1.506, brass);
    for (const x of [-4.95, 4.95]) trim.cyl(0.09, 0.09, 0.046, x, 0.5, side * 1.34, brass, 8);
  }
  for (const x of [-4.18, -0.91, 0.45, 4.2]) {
    metal.box(0.62, 0.14, 1.24, x, 0.64, 0, iron);
    trim.box(0.3, 0.09, 1.06, x, 1.24, 0, steel);
  }
  for (const x of [0.37, 3.59]) {
    const rim = new Cylinder(1.285, 1.285, 0.095, 32, 1, true, -Math.PI * 0.72, Math.PI * 1.44);
    metal.add(rim, steel, metal.at(x, 1.75, 0, 0, Math.PI, Math.PI / 2));
  }
}
