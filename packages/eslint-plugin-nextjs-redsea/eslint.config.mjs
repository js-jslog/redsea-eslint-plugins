import js from "@eslint/js";
import { FlatCompat } from "@eslint/eslintrc";
import prettier from "eslint-config-prettier";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import globals from "globals";

const compat = new FlatCompat({ baseDirectory: import.meta.dirname });

const config = [
  js.configs.recommended,
  prettier,
  {
    languageOptions: {
      ecmaVersion: 2023,
      globals: globals.node,
    },
  },
  {
    files: ["**/*.js"],
    plugins: {
      "simple-import-sort": simpleImportSort,
    },
    rules: {
      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",
    },
  },
  ...compat.config({
    overrides: [
      {
        files: ["**/*.test.js", "**/__test__/**"],
        extends: ["plugin:jest/recommended"],
      },
    ],
  }),
  ...compat.config({
    overrides: [
      {
        files: ["**/*.json"],
        extends: ["plugin:json/recommended-legacy"],
      },
    ],
  }),
  {
    ignores: ["coverage/**"],
  },
];

export default config;
