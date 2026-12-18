import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import astro from 'eslint-plugin-astro';
import globals from 'globals';

export default [
  // cms-auth/src is a verbatim pinned copy of sveltia-cms-auth (reviewed as a diff, not edited).
  {
    ignores: [
      'dist/',
      'dist-cms/',
      '.astro/',
      'node_modules/',
      '.wrangler/',
      'coverage/',
      'cms-auth/src/',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  {
    languageOptions: { globals: { ...globals.node } },
  },
  {
    // Sveltia CMS entry, runs in the browser at /admin/
    files: ['src/cms/**/*.js'],
    languageOptions: { globals: { ...globals.browser } },
  },
];
