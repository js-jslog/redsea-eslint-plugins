const rule = require("./clt-use-client-when-boundary-suffix");
const { RuleTester } = require("eslint");

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2023, sourceType: "module" },
});

ruleTester.run("clt-use-client-when-boundary-suffic", rule, {
  valid: [
    {
      // Test that a named boundary file with a
      // "use client" at the top passes
      code: '"use client";\n\nexport { component } from "./component.client.tsx"',
      filename: "component.boundary.tsx",
    },
    {
      // Test that a named boundary file with a
      // "use client" at the top passes.
      // Although this is not the right pattern
      // for a boundary file.
      code: '"use client";\n\nexport function Component() {}',
      filename: "component.boundary.tsx",
    },
    {
      // Test that a named client component with
      // no "use client" passes
      code: 'console.log("No directive needed");',
      filename: "Component.client.tsx",
    },
    {
      // Test that a named server component with
      // no "use client" passes
      code: 'console.log("No directive needed");',
      filename: "Component.server.tsx",
    },
    {
      // Test that an isomorphic file with no
      // "use client" passes
      code: 'console.log("No directive needed");',
      filename: "isomorphic.ts",
    },
  ],
  invalid: [
    {
      // Test that a named boundary file with no
      // "use client" fails and has one added
      code: 'export { component } from "./component.client";',
      filename: "component.boundary.jsx",
      errors: [
        {
          message:
            'Files with a .boundary.* suffix must have a "use client" directive at the top.',
        },
      ],
      output:
        '"use client";\n\nexport { component } from "./component.client";',
    },
    {
      // Test that a named boundary file with no
      // "use client" fails and has one added.
      // Although this is not the right pattern
      // for a boundary file.
      code: "export default function Component() {}",
      filename: "component.boundary.jsx",
      errors: [
        {
          message:
            'Files with a .boundary.* suffix must have a "use client" directive at the top.',
        },
      ],
      output: '"use client";\n\nexport default function Component() {}',
    },
  ],
});
