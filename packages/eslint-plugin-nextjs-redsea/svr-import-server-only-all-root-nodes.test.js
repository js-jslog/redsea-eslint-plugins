const rule = require("./svr-import-server-only-all-root-nodes");
const { RuleTester } = require("eslint");

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2023, sourceType: "module" },
});

ruleTester.run("svr-import-server-only-all-root-nodes", rule, {
  valid: [
    {
      // Test that a page file with
      // `import "server-only" passes
      code: 'import "server-only";\n\nexport default function Page() {}',
      filename: "/app/page.tsx",
    },
    {
      // Test that a layout file with
      // `import "server-only" passes
      code: 'import "server-only";\n\nconsole.log("Layout");',
      filename: "/app/layout.tsx",
    },
    {
      // Test that a route file with
      // `import "server-only" passes
      code: 'import "server-only";\n\nexport const handler = () => {};',
      filename: "/api/route.ts",
    },
    {
      // Test that a client file without
      // `import "server-only"` passes
      code: "export function Component() {};",
      filename: "component.client.tsx",
    },
    {
      // Test that a boundary file without
      // `import "server-only"` passes
      code: 'export { Component } from "./component.client.tsx";',
      filename: "component.boundary.tsx",
    },
    {
      // Test that an isomorphic file without
      // `import "server-only"` passes
      code: 'console.log("Not a target file");',
      filename: "file.ts",
    },
    {
      // Show that there is still room for
      // improvement. We are not protecting js
      // projects as completely as ts projects.
      code: 'console.log("Not a target file");',
      filename: "/app/page.jsx",
    },
  ],
  invalid: [
    {
      // Test that a page file without
      // `import "server-only"` fails and has it
      // added
      code: "export default function Page() {};",
      filename: "/app/page.tsx",
      errors: [
        {
          message:
            "Files named page.tsx, layout.tsx, or route.ts must have 'import \"server-only\"' at the top.",
        },
      ],
      output: 'import "server-only";\n\nexport default function Page() {};',
    },
    {
      // Test that a layout file without
      // `import "server-only"` fails and has it
      // added
      code: "export default function RootLayout() {};",
      filename: "/app/layout.tsx",
      errors: [
        {
          message:
            "Files named page.tsx, layout.tsx, or route.ts must have 'import \"server-only\"' at the top.",
        },
      ],
      output:
        'import "server-only";\n\nexport default function RootLayout() {};',
    },
    {
      // Test that a route file without
      // `import "server-only"` fails and has it
      // added
      code: "export const handler = () => {};",
      filename: "/api/route.ts",
      errors: [
        {
          message:
            "Files named page.tsx, layout.tsx, or route.ts must have 'import \"server-only\"' at the top.",
        },
      ],
      output: 'import "server-only";\n\nexport const handler = () => {};',
    },
  ],
});
