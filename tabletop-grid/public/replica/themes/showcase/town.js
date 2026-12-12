import { Batch, v, random, pad, steel, slate, iron, cream, brass, curb, tau } from './kit.js';

// 四组窗片继续复用实验的居民区、商区等分区材质，亮灭及闪烁由电网决定。
// 在 10 kV 馈线的杆位之间排街区，给钟楼广场和中央步道留空。
const blocks = [
  // x, z, 面宽, 进深, 楼层, 屋面 (0 红瓦、1 灰瓦、2 陶瓦、3 平顶)
  [-5, -10, 3.5, 2.2, 2, 0],
  [-0.7, -10.2, 3.3, 2.3, 1, 1],
  [3.5, -10, 3.2, 2.2, 2, 2],
  [7, -9.6, 2.5, 2.1, 1, 0],
  [-9.5, -4.35, 3, 2.3, 2, 1],
  [-5.6, -4.25, 3.3, 2.5, 3, 3],
  [-2.55, -4.25, 2.28, 2.36, 2, 0],
  [3.6, -4.33, 4.3, 2.52, 3, 3],
  [7.85, -4.28, 3.22, 2.39, 2, 0],
  [11.15, -3.9, 2.38, 2.25, 1, 1],
  [-11.8, 0.15, 2.7, 2.45, 1, 2],
  [-8.12, 0.1, 3.66, 2.5, 3, 3],
  [-4.22, 0.14, 2.86, 2.45, 2, 0],
  [4.14, 1.17, 2.68, 2.18, 1, 2],
  [7.42, 2.27, 2.85, 2.04, 2, 0],
  [11.12, 2.93, 3.27, 2.16, 1, 1],
  [-10.52, 5.36, 3.05, 2.62, 1, 1],
  [-6.55, 5.27, 3.42, 2.41, 2, 0],
  [-3.08, 5.45, 2.67, 2.46, 1, 2],
  [3.03, 6, 2.92, 2.29, 2, 1],
  [6.9, 6.2, 3.48, 2.35, 1, 0],
  [10.23, 6.3, 2.39, 2.15, 1, 2],
  [-7, 9.72, 2.84, 2.25, 1, 0],
  [-3.36, 10.23, 3.31, 2.35, 1, 1],
  [0.68, 10.46, 3.32, 2.25, 2, 0],
  [4.5, 10.13, 3.2, 2.26, 1, 2],
  [7.86, 9.52, 2.41, 2.06, 1, 1],
];

function cottage({ stone, enamel, roof, trim }, windows, [x, z, w, d, floors, style], i) {
  const h = 0.21 + floors * 1.04,
    top = h + 0.08,
    slope = style === 3 ? 0 : d * 0.43;
  const walls = [0xf6e9ce, 0xf2d9b4, 0xe7e3d4, 0xf9e5cd, 0xf3dcbd, 0xdadfda];
  const tile = [i % 3 ? 0xb96f5b : 0xa75f4b, 0x6b7f8c, 0xd39b6b, 0x8e9390][style];
  const dark = [0x9c503e, 0x485660, 0xba7048, 0x697271][style];
  const sector = (x >= 0 ? 1 : 0) + (z >= 0 ? 2 : 0);
  const glass = windows[sector];
  pad(stone, x, 0.104, z, w + 0.42, d + 0.54, 0.21, 0xc0b5a4, 0.19);
  stone.box(w + 0.13, 0.24, d + 0.13, x, 0.08, z, 0xab9e8b);
  enamel.box(w, h - 0.19, d, x, 0.27, z, walls[i % walls.length]);
  enamel.box(w + 0.29, 0.105, d + 0.29, x, top - 0.04, z, cream);
  if (slope) {
    roof.roof(w, slope, d, x, top + 0.056, z, tile, 0, 0.17);
    roof.box(w + 0.42, 0.095, 0.16, x, top + slope, z, dark);
    for (const k of [-1, 1]) {
      const g = x + k * (w / 2 + 0.183);
      for (const side of [-1, 1]) {
        trim.beam(v(g, top + 0.08, z + side * (d / 2 + 0.17)), v(g, top + slope + 0.055, z), 0.074, cream);
      }
      trim.box(0.51, 0.47, 0.072, x + k * (w / 2 + 0.014), top + 0.13, z, slate, Math.PI * 0.5);
      trim.box(0.64, 0.08, 0.15, x + k * (w / 2 + 0.04), top + 0.12, z, cream, Math.PI * 0.5);
    }
    if (i % 3 !== 1) {
      const xx = x + w * 0.27;
      enamel.box(0.29, 0.73, 0.29, xx, top + slope * 0.62, z - 0.31, 0xc19d81);
      trim.box(0.36, 0.12, 0.36, xx, top + slope * 0.62 + 0.68, z - 0.31, iron);
    }
  } else {
    roof.box(w + 0.18, 0.14, d + 0.18, x, top + 0.053, z, tile);
    trim.box(0.8, 0.32, 0.65, x + 0.61, top + 0.18, z - 0.22, steel);
    for (const s of [-1, 1]) enamel.box(w + 0.24, 0.16, 0.105, x, top + 0.16, z + (s * d) / 2, cream);
  }
  const cols = Math.max(3, Math.floor(w / 0.71)),
    pitch = w / (cols + 0.24);
  for (const side of [-1, 1]) {
    const face = z + side * (d * 0.5 + 0.02);
    for (let floor = 0; floor < floors; floor++) {
      for (let j = 0; j < cols; j++) {
        const xx = x + (j - (cols - 1) * 0.5) * pitch,
          y = 0.56 + 1.04 * floor;
        if (!floor && j === Math.floor((cols - 1) / 2)) {
          enamel.box(0.44, 0.84, 0.08, xx, 0.11, face, dark);
          trim.box(0.62, 0.09, 0.28, xx, 0.92, face + side * 0.07, cream);
          trim.box(0.59, 0.066, 0.23, xx, 0.112, face + side * 0.11, curb);
          continue;
        }
        enamel.box(0.47, 0.611, 0.064, xx, y - 0.04, face, 0x977f68);
        glass.box(0.37, 0.49, 0.035, xx, y + 0.012, face + side * 0.045, 0xf5f1e9);
        trim.box(0.54, 0.072, 0.148, xx, y - 0.06, face + side * 0.026, cream);
        if (style === 3 || i % 3 === 0) trim.box(0.046, 0.53, 0.038, xx, y, face + side * 0.071, cream);
      }
      if (floor > 0 && style === 3) {
        enamel.box(w - 0.14, 0.08, 0.34, x, 0.38 + floor * 1.04, face + side * 0.11, curb);
        trim.box(w - 0.24, 0.066, 0.07, x, 0.72 + floor * 1.04, face + side * 0.24, iron);
        for (let k = 0; k <= cols; k++)
          trim.box(
            0.04,
            0.34,
            0.046,
            x + (k - cols * 0.5) * pitch,
            0.4 + floor * 1.04,
            face + side * 0.24,
            iron,
          );
      }
    }
    if (i % 4 === 1 || style === 3) {
      for (let k = 0; k < 9; k++) {
        const length = (w * 0.88) / 9;
        trim.box(
          length,
          0.09,
          0.44,
          x + (k - 4) * length,
          1.11,
          face + side * 0.16,
          k % 2 ? cream : i % 2 ? 0xb7563c : 0x518681,
        );
      }
    }
  }
}

function clock({ metal, stone, enamel, roof }) {
  pad(stone, 0, 0.21, 0, 3, 3, 0.14, curb, 0.51);
  pad(stone, 0, 0.36, 0, 2.4, 2.4, 0.17, 0xb9ab99, 0.41);
  enamel.box(1.57, 5.33, 1.57, 0, 0.35, 0, 0xffebc6);
  for (const y of [0.48, 3.56, 3.78, 5.46]) stone.box(1.85, 0.115, 1.85, 0, y, 0, cream);
  metal.box(2.02, 0.13, 2.02, 0, 5.63, 0, slate);
  roof.roof(1.91, 1.15, 1.91, 0, 5.75, 0, 0xbd5c43, 0, 0.06);
  metal.cyl(0.03, 0.068, 0.73, 0, 6.76, 0, brass, 8);
  metal.sphere(0.124, 0, 7.49, 0, brass, 1, 8);
  for (let k = 0; k < 4; k++) {
    const a = (k * Math.PI) / 2,
      face = new Batch();
    face.box(0.58, 1.03, 0.075, 0, 0.37, 0.8, slate);
    for (const s of [-1, 1]) {
      face.box(0.25, 1.35, 0.082, s * 0.24, 1.84, 0.82, iron);
      face.box(0.105, 5.01, 0.12, s * 0.735, 0.5, 0.8, cream);
    }
    face.rod(v(0, 4.7, 0.78), v(0, 4.7, 0.93), 0.608, slate, 24);
    face.rod(v(0, 4.7, 0.93), v(0, 4.7, 0.96), 0.528, 0xfff1ce, 24);
    for (let j = 0; j < 12; j++)
      face.box(
        0.047,
        0.069,
        0.03,
        0.436 * Math.cos((j * tau) / 12),
        4.667 + 0.436 * Math.sin((j * tau) / 12),
        0.97,
        slate,
      );
    face.beam(v(-0.24, 4.86, 0.987), v(0, 4.7, 0.987), 0.067, slate);
    face.beam(v(0, 4.7, 0.987), v(0.29, 4.96, 0.987), 0.054, slate);
    enamel.merge(face, face.at(0, 0, 0, a));
  }
}

export function town(parts, windows) {
  const { stone, metal, foliage, trim } = parts;
  const rng = random(114);
  for (const [x, z, w, d] of [
    [0, 0.16, 26.2, 1.08],
    [0, 1.6, 1.58, 15.5],
    [-1, 2.86, 23.5, 1.18],
    [0, 7.94, 18.9, 0.91],
    [0.4, -2.36, 21.2, 0.77],
    [0, 0, 5, 4.95],
  ]) {
    pad(stone, x, 0.061, z, w, d, 0.16, 0xd3c3a9, 0.32);
  }
  clock(parts);
  blocks.forEach((block, i) => cottage(parts, windows, block, i));
  for (const side of [-1, 1]) {
    for (const z of [-2.06, 2.13, 6.55]) {
      const x = side * 1.15;
      metal.cyl(0.045, 0.079, 1.16, x, 0.08, z, slate, 7);
      trim.cyl(0.108, 0.09, 0.28, x, 1.2, z, 0xffdb99, 6);
      metal.cone(0.175, 0.19, x, 1.47, z, slate, 6);
    }
  }
  for (const [x, z] of [
    [-10, -2],
    [-8, -7],
    [-12, 2.3],
    [-3.3, 2.16],
    [-1.9, 1.44],
    [1.93, -1.37],
    [2.08, 3.41],
    [5.8, -2.19],
    [9.6, -1.64],
    [10.25, 4.58],
    [-8.8, 7.43],
    [2.04, 8.61],
    [1.37, -8.04],
  ]) {
    stone.cyl(0.57, 0.55, 0.19, x, 0.01, z, curb, 10);
    metal.cyl(0.067, 0.113, 0.95, x, 0.16, z, 0x856449, 6);
    for (let i = 0; i < 3; i++)
      foliage.sphere(
        0.41 + rng() * 0.2,
        x + Math.cos(2.1 * i) * 0.26,
        1.1 + i * 0.18,
        z + Math.sin(2.1 * i) * 0.24,
        [0x7e9955, 0x99b869, 0xb9cb72][i],
        1.2,
        6,
      );
  }
}
