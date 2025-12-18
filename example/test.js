/**
 * Test script to demonstrate the transform-to-matrix-loader functionality
 */

const fs = require('fs');
const path = require('path');
const loader = require('../index.js');

// Read the input CSS file
const inputPath = path.join(__dirname, 'input.css');
const inputCSS = fs.readFileSync(inputPath, 'utf-8');

console.log('='.repeat(80));
console.log('Transform to Matrix3D Loader - Test');
console.log('='.repeat(80));
console.log('\n--- Input CSS ---\n');
console.log(inputCSS);

// Mock webpack loader context
const mockContext = {
  getOptions: () => ({})
};

// Apply the loader
const output = loader.call(mockContext, inputCSS);

console.log('\n--- Output CSS (with matrix3d) ---\n');
console.log(output);

// Save output to file
const outputPath = path.join(__dirname, 'output.css');
fs.writeFileSync(outputPath, output, 'utf-8');

console.log('\n' + '='.repeat(80));
console.log(`Output saved to: ${outputPath}`);
console.log('='.repeat(80));

// Test with different options
console.log('\n\n--- Testing with commentOriginal option ---\n');

const mockContextWithComment = {
  getOptions: () => ({
    commentOriginal: true
  })
};

const outputWithComment = loader.call(mockContextWithComment, inputCSS);
console.log(outputWithComment);

// Test programmatic API
console.log('\n\n--- Testing Programmatic API ---\n');

const { parseTransform, matrixToCSS } = require('../index.js');

const testCases = [
  'translate(100px, 50px)',
  'rotate(45deg)',
  'scale(1.5)',
  'translate(100px, 50px) rotate(45deg) scale(1.5)',
  'rotateX(30deg) rotateY(45deg)',
  'perspective(500px) rotateY(45deg)'
];

testCases.forEach(transform => {
  const matrix = parseTransform(transform);
  const matrix3d = matrixToCSS(matrix);
  console.log(`Input:  ${transform}`);
  console.log(`Output: ${matrix3d}\n`);
});
