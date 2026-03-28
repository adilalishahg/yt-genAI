module.exports = {
  testEnvironment: 'node',
  coverageDirectory: 'coverage',
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/**/*.test.js',
    '!src/test/**',
  ],
  testMatch: ['**/__tests__/**/*.js', '**/*.test.js'],
}
