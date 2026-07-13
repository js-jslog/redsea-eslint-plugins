# redsea-eslint-plugins

ESLint plugins that enforce Next.js App Router client/server boundary conventions through
file-suffix and import rules.

This is a small pnpm workspace containing two published packages:

| Package                                                                                        | Description                                                                                                                                                       |
| ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`@redsea/eslint-plugin-nextjs`](./packages/eslint-plugin-nextjs-redsea)                       | Core rules — enforce `.server.` / `.client.` / `.boundary.` filename conventions and their relationship to `import "server-only"` and `"use client"`.             |
| [`@redsea/eslint-plugin-nextjs-pkg-export`](./packages/eslint-plugin-nextjs-redsea-pkg-export) | Extends the core rules across package boundaries — enforces `/server` and `/client` export path conventions for library packages. Used alongside the core plugin. |

See each package's README for the rationale, conventions, and setup.
