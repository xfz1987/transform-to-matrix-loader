/**
 * Transform转换器
 * 将各种transform函数转换为4x4矩阵
 */

const { degToRad } = require('./matrix-utils');

/**
 * 将translate转换为矩阵
 * @param {number} x - X轴偏移
 * @param {number} y - Y轴偏移
 * @param {number} z - Z轴偏移
 * @returns {number[]} 4x4矩阵
 */
function translateToMatrix(x, y = 0, z = 0) {
  return [
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    x, y, z, 1
  ];
}

/**
 * 将scale转换为矩阵
 * @param {number} x - X轴缩放
 * @param {number} y - Y轴缩放
 * @param {number} z - Z轴缩放
 * @returns {number[]} 4x4矩阵
 */
function scaleToMatrix(x, y = x, z = 1) {
  return [
    x, 0, 0, 0,
    0, y, 0, 0,
    0, 0, z, 0,
    0, 0, 0, 1
  ];
}

/**
 * 将rotateX转换为矩阵
 * @param {number} angle - 旋转角度（弧度）
 * @returns {number[]} 4x4矩阵
 */
function rotateXToMatrix(angle) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [
    1, 0, 0, 0,
    0, c, s, 0,
    0, -s, c, 0,
    0, 0, 0, 1
  ];
}

/**
 * 将rotateY转换为矩阵
 * @param {number} angle - 旋转角度（弧度）
 * @returns {number[]} 4x4矩阵
 */
function rotateYToMatrix(angle) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [
    c, 0, -s, 0,
    0, 1, 0, 0,
    s, 0, c, 0,
    0, 0, 0, 1
  ];
}

/**
 * 将rotateZ转换为矩阵
 * @param {number} angle - 旋转角度（弧度）
 * @returns {number[]} 4x4矩阵
 */
function rotateZToMatrix(angle) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [
    c, s, 0, 0,
    -s, c, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1
  ];
}

/**
 * 将rotate3d转换为矩阵
 * @param {number} x - X轴分量
 * @param {number} y - Y轴分量
 * @param {number} z - Z轴分量
 * @param {number} angle - 旋转角度（弧度）
 * @returns {number[]} 4x4矩阵
 */
function rotate3dToMatrix(x, y, z, angle) {
  // 归一化旋转轴
  const len = Math.sqrt(x * x + y * y + z * z);
  if (len === 0) {
    return [
      1, 0, 0, 0,
      0, 1, 0, 0,
      0, 0, 1, 0,
      0, 0, 0, 1
    ];
  }

  x /= len;
  y /= len;
  z /= len;

  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const t = 1 - c;

  return [
    t * x * x + c,     t * x * y + z * s, t * x * z - y * s, 0,
    t * x * y - z * s, t * y * y + c,     t * y * z + x * s, 0,
    t * x * z + y * s, t * y * z - x * s, t * z * z + c,     0,
    0,                 0,                 0,                 1
  ];
}

/**
 * 将skewX转换为矩阵
 * @param {number} angle - 倾斜角度（弧度）
 * @returns {number[]} 4x4矩阵
 */
function skewXToMatrix(angle) {
  const t = Math.tan(angle);
  return [
    1, 0, 0, 0,
    t, 1, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1
  ];
}

/**
 * 将skewY转换为矩阵
 * @param {number} angle - 倾斜角度（弧度）
 * @returns {number[]} 4x4矩阵
 */
function skewYToMatrix(angle) {
  const t = Math.tan(angle);
  return [
    1, t, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1
  ];
}

/**
 * 将perspective转换为矩阵
 * @param {number} d - 透视距离
 * @returns {number[]} 4x4矩阵
 */
function perspectiveToMatrix(d) {
  return [
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, -1/d,
    0, 0, 0, 1
  ];
}

/**
 * 将matrix转换为4x4矩阵
 * @param {number[]} values - matrix的6个值 [a, b, c, d, e, f]
 * @returns {number[]} 4x4矩阵
 */
function matrix2dTo3d(values) {
  const [a, b, c, d, e, f] = values;
  return [
    a, b, 0, 0,
    c, d, 0, 0,
    0, 0, 1, 0,
    e, f, 0, 1
  ];
}

module.exports = {
  translateToMatrix,
  scaleToMatrix,
  rotateXToMatrix,
  rotateYToMatrix,
  rotateZToMatrix,
  rotate3dToMatrix,
  skewXToMatrix,
  skewYToMatrix,
  perspectiveToMatrix,
  matrix2dTo3d,
  degToRad
};
