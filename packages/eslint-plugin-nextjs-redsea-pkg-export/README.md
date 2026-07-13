# @redsea/eslint-plugin-nextjs-pkg-export

### 🔗 A covenant between two worlds

##### Define package exports which can be imported with redsea safety

Extend your static analysis of server / client contexts out beyond your package. Only necessary if
you are defining library packages for consumption by nextjs apps.

<br>

# How it works

## Redsea

This is an augmentation to the functionality of
[@redsea/eslint-plugin-nextjs](../eslint-plugin-nextjs-redsea/README.md) for users who wish to
create libraries which can be consumed safely in to redsea implemented projects.

You will need @redsea/eslint-plugin-nextjs before adding @redsea/eslint-plugin-nextjs-pkg-export.

## Export name conventions

In line with Redsea's standard assertion that `/server` and `/client` import paths should have
consequences on the contents and names of the files doing the importing, this additional rule set
will ensure that any server or client code being exported from a package.json will be part of
appropriately named packages.

# Requirements

See the requirements of the base redsea package.

# Setup

The rules for this particular plugin should be applied in a config block scoped to `**/*.json`
files, parsed with `jsonc-eslint-parser`. Here's a demonstration of the relevant lines in an example
`eslint.config.mjs` flat config file:

```js
/* eslint.config.mjs */
import jsoncParser from "jsonc-eslint-parser";
import nextjsRedseaPkgExport from "@redsea/eslint-plugin-nextjs-pkg-export";

export default [
  ...
  {
    files: ["**/*.json"],
    languageOptions: { parser: jsoncParser },
    plugins: {
      "@redsea/nextjs-pkg-export": nextjsRedseaPkgExport,
    },
    rules: {
      "@redsea/nextjs-pkg-export/svr-pkg-export-server-when-imports-server-suffix":
        "error",
      "@redsea/nextjs-pkg-export/clt-pkg-export-client-when-imports-client-suffix":
        "error",
    },
  },
  ...
];
```
