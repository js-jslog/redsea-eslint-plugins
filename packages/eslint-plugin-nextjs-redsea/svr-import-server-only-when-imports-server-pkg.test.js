const rule = require("./svr-import-server-only-when-imports-server-pkg");
const { RuleTester } = require("eslint");

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2023, sourceType: "module" },
});

ruleTester.run("svr-import-server-only-when-imports-server-pkg", rule, {
  valid: [
    {
      // Test that a file importing a package
      // ending with /server, with `import
      // "server-only"` passes.
      code: 'import "server-only";\nimport { something } from "dependency/server";',
      filename: "component.tsx",
    },
    {
      // Test that a file exporting a package
      // ending with /server, with `import
      // "server-only"` passes
      code: 'import "server-only";\nexport { something } from "dependency/server";',
      filename: "component.tsx",
    },
    {
      // Test that a file importing a package
      // without /server suffix passes
      code: 'import { something } from "dependency";',
      filename: "component.tsx",
    },
    {
      // Test that a file importing a package
      // ending with /client passes
      code: 'import { something } from "dependency/client";',
      filename: "component.tsx",
    },
    {
      // Test that a file exporting a package
      // not ending with /server passes
      code: 'export { something } from "dependency/pino";',
      filename: "component.tsx",
    },
    {
      // Test that a file not importing or
      // exporting any files passes
      code: 'console.log("No imports or exports");',
      filename: "component.tsx",
    },
    {
      // Test that a file importing a package
      // ending with /server, with "use server"
      // passes
      code: '"use server";\nimport { something } from "dependency/server";',
      filename: "component.tsx",
    },
    {
      // Test that a file with dynamic import
      // of /server package with `import
      // "server-only"` passes
      code: 'import "server-only";\nasync function load() { const module = await import("dependency/server"); }',
      filename: "component.tsx",
    },
    {
      // Test that a file with dynamic import
      // without /server passes without `import
      // "server-only"`
      code: 'async function load() { const module = await import("dependency"); }',
      filename: "component.tsx",
    },
    {
      // Test that a file with dynamic import
      // of /client passes without `import
      // "server-only"`
      code: 'async function load() { const module = await import("dependency/client"); }',
      filename: "component.tsx",
    },
    {
      // Test that a file with dynamic import
      // of /server package with "use server"
      // passes
      code: '"use server";\nasync function load() { const module = await import("dependency/server"); }',
      filename: "component.tsx",
    },
  ],
  invalid: [
    {
      // Test that a file importing a package
      // ending with /server, without `import
      // "server-only"`
      // fails and has it added
      code: 'import { something } from "dependency/server";',
      filename: "component.tsx",
      errors: [
        {
          message:
            "Files importing or exporting a package module ending with /server must have 'import \"server-only\"' or 'use server' at the top.",
        },
      ],
      output:
        'import "server-only";\n\nimport { something } from "dependency/server";',
    },
    {
      // Test that a file exporting a package
      // ending with /server, without `import
      // "server-only"`
      // fails and has it added
      code: 'export { something } from "dependency/server";',
      filename: "component.tsx",
      errors: [
        {
          message:
            "Files importing or exporting a package module ending with /server must have 'import \"server-only\"' or 'use server' at the top.",
        },
      ],
      output:
        'import "server-only";\n\nexport { something } from "dependency/server";',
    },
    {
      // Test that a file with dynamic import
      // of /server package, without `import
      // "server-only"`
      // fails and has it added
      code: 'async function load() { const module = await import("dependency/server"); }',
      filename: "component.tsx",
      errors: [
        {
          message:
            "Files importing or exporting a package module ending with /server must have 'import \"server-only\"' or 'use server' at the top.",
        },
      ],
      output:
        'import "server-only";\n\nasync function load() { const module = await import("dependency/server"); }',
    },
  ],
});
