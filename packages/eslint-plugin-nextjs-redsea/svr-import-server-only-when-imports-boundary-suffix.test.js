const rule = require("./svr-import-server-only-when-imports-boundary-suffix");
const { RuleTester } = require("eslint");

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2023, sourceType: "module" },
});

ruleTester.run("svr-import-server-only-when-imports-boundary-suffix", rule, {
  valid: [
    {
      // Test that a file importing a boundary
      // file, with `import "server-only"` passes.
      // Note that the file is not named
      // appropriately. That is for another rule
      // to enforce.
      code: 'import "server-only";\nimport { something } from "./module.boundary";',
      filename: "component.tsx",
    },
    {
      // Test that a file exporting a boundary
      // file, with `import "server-only"` passes
      code: 'import "server-only";\nexport { something } from "./module.boundary";',
      filename: "component.tsx",
    },
    {
      // Test that a file importing a non-boundary
      // file passes
      code: 'import { something } from "./module.client";',
      filename: "component.tsx",
    },
    {
      // Test that a file exporting a non-boundary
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
      // Test that a file importing a boundary
      // file
      // with "use server" passes
      code: '"use server";\nimport { something } from "./module.boundary";',
      filename: "component.tsx",
    },
    {
      // Test that a file exporting a boundary
      // file
      // with "use server" passes
      code: '"use server";\nexport { something } from "./module.boundary";',
      filename: "component.tsx",
    },
  ],
  invalid: [
    {
      // Test that a file importing a boundary
      // file, without `import "server-only"`
      // fails and has it added
      code: 'import { something } from "./module.boundary";',
      filename: "component.tsx",
      errors: [
        {
          message:
            "Files importing or exporting a module with a .boundary.* suffix must have 'import \"server-only\"' or 'use server' at the top.",
        },
      ],
      output:
        'import "server-only";\n\nimport { something } from "./module.boundary";',
    },
    {
      // Test that a file exporting a boundary
      // file, without `import "server-only"`
      // fails and has it added
      code: 'export { something } from "./module.boundary";',
      filename: "component.tsx",
      errors: [
        {
          message:
            "Files importing or exporting a module with a .boundary.* suffix must have 'import \"server-only\"' or 'use server' at the top.",
        },
      ],
      output:
        'import "server-only";\n\nexport { something } from "./module.boundary";',
    },
  ],
});
