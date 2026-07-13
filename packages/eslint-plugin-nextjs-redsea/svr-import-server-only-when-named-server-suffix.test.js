const rule = require("./svr-import-server-only-when-named-server-suffix");
const { RuleTester } = require("eslint");

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2023, sourceType: "module" },
});

ruleTester.run("svr-import-server-only-when-named-server-suffix", rule, {
  valid: [
    {
      // Test that a named server file with
      // `import "server-only" passes
      code: 'import "server-only";\n\nconsole.log("Hello from server");',
      filename: "function.server.ts",
    },
    {
      // Test that a named server file with
      // `import "server-only" passes
      code: 'import "server-only";\n\nexport default function ServerComponent() {}',
      filename: "component.server.js",
    },
    {
      // Test that a client named file without
      // `import "server-only" passes
      code: 'console.log("No directive needed in client");',
      filename: "component.client.tsx",
    },
    {
      // Test that an isomorphic file without
      // `import "server-only" passes
      code: 'console.log("No directive needed in isomorphic");',
      filename: "component.tsx",
    },
  ],
  invalid: [
    {
      // Test that a server named file without
      // `import "server-only" fails and has it
      // added
      code: 'console.log("Missing directive");',
      filename: "function.server.tsx",
      errors: [
        {
          message:
            "Files with a .server.* suffix must have 'import \"server-only\"' at the top.",
        },
      ],
      output: 'import "server-only";\n\nconsole.log("Missing directive");',
    },
    {
      // Test that a server named file without
      // `import "server-only" fails and has it
      // added
      code: "export default function Component() {}",
      filename: "component.server.tsx",
      errors: [
        {
          message:
            "Files with a .server.* suffix must have 'import \"server-only\"' at the top.",
        },
      ],
      output: 'import "server-only";\n\nexport default function Component() {}',
    },
  ],
});
