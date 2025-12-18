/**
 * Transform解析器
 * 解析CSS transform字符串为transform函数数组
 */

const {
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
} = require('./transform-converter');

const { createIdentityMatrix, multiplyMatrices } = require('./matrix-utils');

/**
 * 解析单位值（支持px, em, rem, %, deg, rad, turn等）
 * @param {string} value - 带单位的值
 * @returns {number} 数值
 */
function parseValue(value) {
  value = value.trim();

  // 处理角度单位
  if (value.endsWith('deg')) {
    return degToRad(parseFloat(value));
  } else if (value.endsWith('rad')) {
    return parseFloat(value);
  } else if (value.endsWith('turn')) {
    return parseFloat(value) * 2 * Math.PI;
  } else if (value.endsWith('grad')) {
    return degToRad(parseFloat(value) * 0.9);
  }

  // 处理其他单位，统一转为数值（px等）
  return parseFloat(value) || 0;
}

/**
 * 解析transform函数的参数
 * @param {string} argsStr - 参数字符串
 * @returns {number[]} 参数数组
 */
function parseArgs(argsStr) {
  return argsStr
    .split(',')
    .map(arg => parseValue(arg.trim()));
}

/**
 * 解析单个transform函数
 * @param {string} funcName - 函数名
 * @param {string} argsStr - 参数字符串
 * @returns {number[]} 对应的4x4矩阵
 */
function parseTransformFunction(funcName, argsStr) {
  const args = parseArgs(argsStr);

  switch (funcName) {
    case 'translate':
      return translateToMatrix(args[0] || 0, args[1] || 0, 0);

    case 'translateX':
      return translateToMatrix(args[0] || 0, 0, 0);

    case 'translateY':
      return translateToMatrix(0, args[0] || 0, 0);

    case 'translateZ':
      return translateToMatrix(0, 0, args[0] || 0);

    case 'translate3d':
      return translateToMatrix(args[0] || 0, args[1] || 0, args[2] || 0);

    case 'scale':
      return scaleToMatrix(args[0] || 1, args[1] || args[0] || 1, 1);

    case 'scaleX':
      return scaleToMatrix(args[0] || 1, 1, 1);

    case 'scaleY':
      return scaleToMatrix(1, args[0] || 1, 1);

    case 'scaleZ':
      return scaleToMatrix(1, 1, args[0] || 1);

    case 'scale3d':
      return scaleToMatrix(args[0] || 1, args[1] || 1, args[2] || 1);

    case 'rotate':
      return rotateZToMatrix(args[0] || 0);

    case 'rotateX':
      return rotateXToMatrix(args[0] || 0);

    case 'rotateY':
      return rotateYToMatrix(args[0] || 0);

    case 'rotateZ':
      return rotateZToMatrix(args[0] || 0);

    case 'rotate3d':
      return rotate3dToMatrix(
        args[0] || 0,
        args[1] || 0,
        args[2] || 0,
        args[3] || 0
      );

    case 'skew':
      // skew(x, y) = skewX(x) * skewY(y)
      const skewXMatrix = skewXToMatrix(args[0] || 0);
      const skewYMatrix = skewYToMatrix(args[1] || 0);
      return multiplyMatrices(skewXMatrix, skewYMatrix);

    case 'skewX':
      return skewXToMatrix(args[0] || 0);

    case 'skewY':
      return skewYToMatrix(args[0] || 0);

    case 'perspective':
      return perspectiveToMatrix(args[0] || 0);

    case 'matrix':
      // 2D matrix: matrix(a, b, c, d, e, f)
      return matrix2dTo3d(args);

    case 'matrix3d':
      // 直接返回16个值
      return args.length === 16 ? args : createIdentityMatrix();

    default:
      console.warn(`Unknown transform function: ${funcName}`);
      return createIdentityMatrix();
  }
}

/**
 * 解析完整的transform字符串
 * @param {string} transformStr - transform字符串
 * @returns {number[]} 最终的4x4矩阵
 */
function parseTransform(transformStr) {
  if (!transformStr || transformStr === 'none') {
    return createIdentityMatrix();
  }

  // 匹配所有transform函数
  const funcRegex = /(\w+)\(([^)]+)\)/g;
  const matches = [...transformStr.matchAll(funcRegex)];

  if (matches.length === 0) {
    return createIdentityMatrix();
  }

  // 从右到左依次应用transform（因为矩阵乘法的顺序）
  let resultMatrix = createIdentityMatrix();

  for (const match of matches) {
    const funcName = match[1];
    const argsStr = match[2];
    const matrix = parseTransformFunction(funcName, argsStr);
    resultMatrix = multiplyMatrices(resultMatrix, matrix);
  }

  return resultMatrix;
}

module.exports = {
  parseTransform,
  parseTransformFunction,
  parseValue
};
