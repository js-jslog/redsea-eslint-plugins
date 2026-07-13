import js from "@eslint/js";
import globals from "globals";

// Root files only; packages self-lint.
export default [
  {
    ignores: [
      "packages/**",
      "**/node_modules/**",
      "**/dist/**",
      "**/coverage/**",
      "**/.next/**",
    ],
  },
  js.configs.recommended,
  {
    files: ["**/*.{js,mjs,cjs}"],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: "module",
      globals: globals.node,
    },
  },
];
