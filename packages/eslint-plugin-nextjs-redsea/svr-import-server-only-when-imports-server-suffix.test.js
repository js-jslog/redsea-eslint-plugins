const rule = require("./svr-import-server-only-when-imports-server-suffix");
const { RuleTester } = require("eslint");

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2023, sourceType: "module" },
});

ruleTester.run("svr-import-server-only-when-imports-server-suffix", rule, {
  valid: [
    {
      // Test that a file importing a server
      // file, with `import "server-only"` passes.
      // Note that the file is not named
      // appropriately. That is for another rule
      // to enforce.
      code: 'import "server-only";\nimport { something } from "./module.server";',
      filename: "component.tsx",
    },
    {
      // Test that a file exporting a server
      // file, with `import "server-only"` passes
      code: 'import "server-only";\nexport { something } from "./module.server";',
      filename: "component.tsx",
    },
    {
      // Test that a file importing a non-server
      // file passes
      code: 'import { something } from "./module.client";',
      filename: "component.tsx",
    },
    {
      // Test that a file exporting a non-server
      // file passes
      code: 'export { something } from "./module.client";',
      filename: "component.tsx",
    },
    {
      // Test that a file not importing or
      // exporting any files passes
      code: 'console.log("No imports or exports");',
      filename: "component.tsx",
    },
    {
      // Test that a file importing a server file
      // with "use server" passes
      code: '"use server";\nimport { something } from "./module.server";',
      filename: "component.tsx",
    },
  ],
  invalid: [
    {
      // Test that a file importing a server
      // file, without `import "server-only"`
      // fails and has it added
      code: 'import { something } from "./module.server";',
      filename: "component.tsx",
      errors: [
        {
          message:
            "Files importing or exporting a module with a .server.* suffix must have 'import \"server-only\"' or 'use server' at the top.",
        },
      ],
      output:
        'import "server-only";\n\nimport { something } from "./module.server";',
    },
    {
      // Test that a file exporting a server
      // file, without `import "server-only"`
      // fails and has it added
      code: 'export { something } from "./module.server";',
      filename: "component.tsx",
      errors: [
        {
          message:
            "Files importing or exporting a module with a .server.* suffix must have 'import \"server-only\"' or 'use server' at the top.",
        },
      ],
      output:
        'import "server-only";\n\nexport { something } from "./module.server";',
    },
  ],
});
