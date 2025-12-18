/**
 * Transform to Matrix3D Webpack Loader
 * 将CSS中的transform属性转换为matrix3d
 */

const { parseTransform } = require('./transform-parser');
const { matrixToCSS } = require('./matrix-utils');

/**
 * Webpack Loader主函数
 * @param {string} source - 源代码内容
 * @returns {string} 转换后的代码
 */
module.exports = function transformToMatrixLoader(source) {
  // 获取loader选项
  const options = this.getOptions() || {};
  const {
    test = /transform\s*:\s*([^;]+);/g,
    preserveOriginal = false,
    commentOriginal = false
  } = options;

  // 转换transform属性
  const result = source.replace(
    test,
    (match, transformValue) => {
      try {
        // 解析transform为矩阵
        const matrix = parseTransform(transformValue.trim());
        const matrix3dStr = matrixToCSS(matrix);

        // 根据选项决定输出格式
        if (preserveOriginal) {
          // 保留原始transform，同时添加matrix3d
          return `${match}\n  transform: ${matrix3dStr};`;
        } else if (commentOriginal) {
          // 注释原始transform，使用matrix3d
          return `/* ${match} */\n  transform: ${matrix3dStr};`;
        } else {
          // 直接替换为matrix3d
          return `transform: ${matrix3dStr};`;
        }
      } catch (error) {
        // 出错时保留原始值
        console.error(`Error converting transform: ${transformValue}`, error);
        return match;
      }
    }
  );

  return result;
};

/**
 * 导出工具函数，供外部使用
 */
module.exports.parseTransform = parseTransform;
module.exports.matrixToCSS = matrixToCSS;
