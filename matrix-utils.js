/**
 * 矩阵运算工具库
 * 处理4x4矩阵的创建、乘法等操作
 */

/**
 * 创建单位矩阵
 * @returns {number[]} 4x4单位矩阵（16个元素的一维数组）
 */
function createIdentityMatrix() {
  return [
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1
  ];
}

/**
 * 矩阵乘法 (4x4矩阵)
 * @param {number[]} a - 第一个矩阵
 * @param {number[]} b - 第二个矩阵
 * @returns {number[]} 结果矩阵
 */
function multiplyMatrices(a, b) {
  const result = new Array(16);

  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      let sum = 0;
      for (let k = 0; k < 4; k++) {
        sum += a[row * 4 + k] * b[k * 4 + col];
      }
      result[row * 4 + col] = sum;
    }
  }

  return result;
}

/**
 * 将矩阵转换为matrix3d CSS字符串
 * @param {number[]} matrix - 4x4矩阵
 * @returns {string} matrix3d CSS字符串
 */
function matrixToCSS(matrix) {
  // 保留6位小数，去除不必要的尾随零
  const values = matrix.map(v => {
    const rounded = Math.round(v * 1000000) / 1000000;
    return rounded;
  });
  return `matrix3d(${values.join(', ')})`;
}

/**
 * 角度转弧度
 * @param {number} degrees - 角度
 * @returns {number} 弧度
 */
function degToRad(degrees) {
  return degrees * Math.PI / 180;
}

module.exports = {
  createIdentityMatrix,
  multiplyMatrices,
  matrixToCSS,
  degToRad
};
