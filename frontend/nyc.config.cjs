module.exports = {
  all: true,
  include: ['src/**/*.{js,jsx}'],
  exclude: ['src/main.jsx', 'src/setupTests.js', 'src/**/*.test.js', 'src/**/*.test.jsx', 'src/__mocks__/**'],
  reporter: ['text', 'html', 'json-summary'],
  'check-coverage': true,
  statements: 50,
  branches: 50,
  functions: 50,
  lines: 50,
};
