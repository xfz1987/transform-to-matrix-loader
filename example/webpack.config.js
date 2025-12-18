/**
 * Example webpack configuration using transform-to-matrix-loader
 */

const path = require('path');

module.exports = {
  mode: 'development',
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js'
  },
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [
          'style-loader',
          'css-loader',
          {
            loader: 'transform-to-matrix-loader',
            options: {
              // Default: directly replace with matrix3d
              preserveOriginal: false,
              commentOriginal: false
            }
          }
        ]
      }
    ]
  }
};

// Alternative configuration with preserveOriginal
module.exports.preserveOriginal = {
  mode: 'development',
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js'
  },
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [
          'style-loader',
          'css-loader',
          {
            loader: 'transform-to-matrix-loader',
            options: {
              preserveOriginal: true  // Keep both original and matrix3d
            }
          }
        ]
      }
    ]
  }
};

// Alternative configuration with commentOriginal
module.exports.commentOriginal = {
  mode: 'development',
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js'
  },
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [
          'style-loader',
          'css-loader',
          {
            loader: 'transform-to-matrix-loader',
            options: {
              commentOriginal: true  // Comment original, use matrix3d
            }
          }
        ]
      }
    ]
  }
};
