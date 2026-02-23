import js from '@eslint/js';
import globals from 'globals';

export default [
  {
    ignores: ['**/node_modules/**'],
  },
  js.configs.recommended,
  // CommonJS — mario-kart-game (no "type": "module")
  {
    files: ['modules/mario-kart-game/**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'commonjs',
      globals: {
        ...globals.node,
      },
    },
    rules: {
      'no-unused-vars': 'warn',
      'no-console': 'off',
    },
  },
  // ES Modules — generate-qrCode-and-password and shopee-cart
  {
    files: [
      'modules/generate-qrCode-and-password/**/*.js',
      'modules/shopee-cart/**/*.js',
    ],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        ...globals.node,
      },
    },
    rules: {
      'no-unused-vars': 'warn',
      'no-console': 'off',
    },
  },
];
