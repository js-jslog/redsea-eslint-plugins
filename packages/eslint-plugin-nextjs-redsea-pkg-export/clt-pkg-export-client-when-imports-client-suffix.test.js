const rule = require("./clt-pkg-export-client-when-imports-client-suffix");
const { RuleTester } = require("eslint");

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2023, sourceType: "module" },
});

ruleTester.run("pkg-client-export-name-when-imports-client-file", rule, {
  valid: [
    {
      // Test that an export ending with /client
      // importing a .client.js file passes
      code: `({
  "exports": {
    "./client": {
      "import": "./dist/index.client.js"
    }
  }
})`,
      filename: "package.json",
    },
    {
      // Test that an export with /client suffix
      // importing .client.js with types field
      // passes
      code: `({
  "exports": {
    "./client": {
      "types": "./dist/index.client.d.ts",
      "import": "./dist/index.client.js"
    }
  }
})`,
      filename: "package.json",
    },
    {
      // Test that a nested export path with
      // /client
      // importing .client.js passes
      code: `({
  "exports": {
    "./subpackage/client": {
      "import": "./dist/index.subpackage.client.js"
    }
  }
})`,
      filename: "package.json",
    },
    {
      // Test that an export not ending with
      // /client
      // importing a non-.client.js file passes
      code: `({
  "exports": {
    "./server": {
      "import": "./dist/index.server.js"
    }
  }
})`,
      filename: "package.json",
    },
    {
      // Test that root export importing
      // non-.client.js file passes
      code: `({
  "exports": {
    ".": {
      "import": "./dist/index.js"
    }
  }
})`,
      filename: "package.json",
    },
    {
      // Test that package.json without exports
      // passes
      code: `({
  "name": "test-package",
  "version": "1.0.0"
})`,
      filename: "package.json",
    },
    {
      // Test that non-package.json files are
      // ignored
      code: `({
  "exports": {
    "./wrong": {
      "import": "./dist/index.client.js"
    }
  }
})`,
      filename: "config.json",
    },
  ],
  invalid: [
    {
      // Test that an export not ending with
      // /client
      // importing a .client.js file fails
      code: `({
  "exports": {
    "./wrong": {
      "import": "./dist/index.client.js"
    }
  }
})`,
      filename: "package.json",
      errors: [
        {
          messageId: "invalidExportName",
          data: { exportName: "./wrong" },
        },
      ],
    },
    {
      // Test that root export importing
      // .client.js file fails
      code: `({
  "exports": {
    ".": {
      "import": "./dist/index.client.js"
    }
  }
})`,
      filename: "package.json",
      errors: [
        {
          messageId: "invalidExportName",
          data: { exportName: "." },
        },
      ],
    },
    {
      // Test that multiple invalid exports are
      // caught
      code: `({
  "exports": {
    "./api": {
      "import": "./dist/api.client.js"
    },
    "./utils": {
      "import": "./dist/utils.client.js"
    }
  }
})`,
      filename: "package.json",
      errors: [
        {
          messageId: "invalidExportName",
          data: { exportName: "./api" },
        },
        {
          messageId: "invalidExportName",
          data: { exportName: "./utils" },
        },
      ],
    },
  ],
});
