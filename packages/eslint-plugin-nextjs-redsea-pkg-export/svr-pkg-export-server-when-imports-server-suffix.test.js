const rule = require("./svr-pkg-export-server-when-imports-server-suffix");
const { RuleTester } = require("eslint");

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2023, sourceType: "module" },
});

ruleTester.run("pkg-server-export-name-when-imports-server-file", rule, {
  valid: [
    {
      // Test that an export ending with /server
      // importing a .server.js file passes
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
      // Test that an export with /server suffix
      // importing .server.js with types field
      // passes
      code: `({
  "exports": {
    "./server": {
      "types": "./dist/index.server.d.ts",
      "import": "./dist/index.server.js"
    }
  }
})`,
      filename: "package.json",
    },
    {
      // Test that a nested export path with
      // /server importing .server.js passes
      code: `({
  "exports": {
    "./subpackage/server": {
      "import": "./dist/index.subpackage.server.js"
    }
  }
})`,
      filename: "package.json",
    },
    {
      // Test that an export not ending with
      // /server importing a non-.server.js file
      // passes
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
      // Test that root export importing
      // non-.server.js file passes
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
      "import": "./dist/index.server.js"
    }
  }
})`,
      filename: "config.json",
    },
  ],
  invalid: [
    {
      // Test that an export not ending with
      // /server importing a .server.js file fails
      code: `({
  "exports": {
    "./wrong": {
      "import": "./dist/index.server.js"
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
      // .server.js file fails
      code: `({
  "exports": {
    ".": {
      "import": "./dist/index.server.js"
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
      "import": "./dist/api.server.js"
    },
    "./utils": {
      "import": "./dist/utils.server.js"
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
