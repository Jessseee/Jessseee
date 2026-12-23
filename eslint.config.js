import eslintConfigPrettier from 'eslint-config-prettier';
import eslintPluginSvelte from 'eslint-plugin-svelte';
import globals from 'globals';
import tsEslint from './tooling/eslint/index.js';

export default tsEslint.config(
  ...tsEslint.configs.recommended,
  ...eslintPluginSvelte.configs['flat/recommended'],
  eslintConfigPrettier,
  ...eslintPluginSvelte.configs['flat/prettier'],
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: { ...globals.node, ...globals.browser },
      parserOptions: {
        parser: tsEslint.parser,
        extraFileExtensions: ['.svelte'],
      },
    },
  },
  {
    // These components receive external URLs or paths already resolved by their caller.
    files: ['src/lib/components/{Button,IconLink,Experience,ProjectLink}.svelte'],
    rules: { 'svelte/no-navigation-without-resolve': ['error', { ignoreLinks: true }] },
  },
  {
    ignores: [
      '.svelte-kit',
      'build',
      'node_modules',
      '.idea',
      'tmp',
      'static',
      'public',
      '.cloudflare',
    ],
  }
);
