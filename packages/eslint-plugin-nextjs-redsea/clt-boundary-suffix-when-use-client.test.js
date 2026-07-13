const rule = require("./clt-boundary-suffix-when-use-client"); // Replace with the actual path to your rule
const { RuleTester } = require("eslint");

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2023, sourceType: "module" },
});

ruleTester.run("clt-boundary-suffix-when-use-client", rule, {
  valid: [
    {
      // Test that a correctly named typescript
      // boundary file passes
      code: '"use client";\nexport { Component } from "./component1.client.tsx";',
      filename: "component.boundary.tsx",
    },
    {
      // Test that a correctly named javascript
      // boundary file passes
      code: '"use client";\nexport { Component } from "./component2.client.jsx";',
      filename: "component.boundary.jsx",
    },
    {
      // Test that a non-boundary file isn't
      // required to have the "use client"
      code: 'console.log("No directive");',
      filename: "component.tsx",
    },
    {
      // Test that error.tsx pages are exempt from
      // the boundary file naming condition
      code: '"use client";\nconsole.log("Error page");',
      filename: "/some/path/error.tsx",
    },
  ],
  invalid: [
    {
      // Test that a boundary file without the
      // suffix fails
      code: '"use client";\nconsole.log("Missing boundary");',
      filename: "component.tsx",
      errors: [
        {
          message:
            'Files with "use client" directive must have a .boundary.* suffix.',
        },
      ],
    },
    {
      // Test that a boundary file with the wrong
      // suffix fails
      code: '"use client";\nconsole.log("Wrong suffix");',
      filename: "component.client.tsx",
      errors: [
        {
          message:
            'Files with "use client" directive must have a .boundary.* suffix.',
        },
      ],
    },
  ],
});
