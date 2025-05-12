// eslint.config.js
const { FlatCompat } = require('@eslint/eslintrc');

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

module.exports = [
  ...compat.config({
    extends: ['plugin:@angular-eslint/recommended'],
  }),
  {
    files: ['*.html'],
    plugins: ['@angular-eslint/template'],
    rules: {
      '@angular-eslint/template/block-closing-brace-newline-after': 'always',
    },
  },
];
