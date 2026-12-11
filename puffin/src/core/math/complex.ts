/**
 * 复数与复数线性代数运算模块（用于对称分量法及节点导纳矩阵求解）
 */

export interface Complex {
  re: number;
  im: number;
}

export const C = (re: number, im = 0): Complex => ({ re, im });

export const fromPolar = (mag: number, deg: number): Complex => {
  const rad = (deg * Math.PI) / 180;
  return { re: mag * Math.cos(rad), im: mag * Math.sin(rad) };
};

export const cAdd = (a: Complex, b: Complex): Complex => ({
  re: a.re + b.re,
  im: a.im + b.im,
});

export const cSub = (a: Complex, b: Complex): Complex => ({
  re: a.re - b.re,
  im: a.im - b.im,
});

export const cMul = (a: Complex, b: Complex): Complex => ({
  re: a.re * b.re - a.im * b.im,
  im: a.re * b.im + a.im * b.re,
});

export const cDiv = (a: Complex, b: Complex): Complex => {
  const denom = b.re * b.re + b.im * b.im;
  if (denom < 1e-18) {
    return { re: 0, im: 0 };
  }
  return {
    re: (a.re * b.re + a.im * b.im) / denom,
    im: (a.im * b.re - a.re * b.im) / denom,
  };
};

export const cScale = (a: Complex, k: number): Complex => ({
  re: a.re * k,
  im: a.im * k,
});

export const cConj = (a: Complex): Complex => ({ re: a.re, im: -a.im });

export const cAbs = (a: Complex): number => Math.hypot(a.re, a.im);

export const cArgDeg = (a: Complex): number => (Math.atan2(a.im, a.re) * 180) / Math.PI;

/** 对称分量旋转算子 a = 1∠120°, a² = 1∠-120° */
export const ALPHA: Complex = fromPolar(1, 120);
export const ALPHA2: Complex = fromPolar(1, -120);

/**
 * 复数线性方程组求解 A * x = b（高斯列主元消去法，供后续环网节点导纳矩阵求解复用）
 */
export function solveComplexLinearSystem(A: Complex[][], b: Complex[]): Complex[] {
  const n = b.length;
  const M = A.map((row, i) => [...row.map((v) => ({ ...v })), { ...b[i] }]);

  for (let col = 0; col < n; col++) {
    let pivot = col;
    let maxAbs = cAbs(M[col][col]);
    for (let row = col + 1; row < n; row++) {
      const mag = cAbs(M[row][col]);
      if (mag > maxAbs) {
        maxAbs = mag;
        pivot = row;
      }
    }
    if (maxAbs < 1e-14) {
      throw new Error(`复数矩阵奇异，无法求解（第 ${col} 列主元为 0）`);
    }
    if (pivot !== col) {
      [M[col], M[pivot]] = [M[pivot], M[col]];
    }

    const diag = M[col][col];
    for (let j = col; j <= n; j++) {
      M[col][j] = cDiv(M[col][j], diag);
    }

    for (let row = 0; row < n; row++) {
      if (row === col) continue;
      const factor = M[row][col];
      if (cAbs(factor) < 1e-15) continue;
      for (let j = col; j <= n; j++) {
        M[row][j] = cSub(M[row][j], cMul(factor, M[col][j]));
      }
    }
  }

  return M.map((row) => row[n]);
}
