const rule = require("./svr-server-suffix-when-import-server-only");
const { RuleTester } = require("eslint");

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2023, sourceType: "module" },
});

ruleTester.run("svr-server-suffix-when-import-server-only", rule, {
  valid: [
    {
      // Test that a file with
      // `import "server-only", and named with a
      // server suffix passes
      code: 'import "server-only";\n\nconsole.log("Server logic");',
      filename: "component.server.tsx",
    },
    {
      // Test that a layout file with
      // `import "server-only", passes even
      // without a server suffix
      code: 'import "server-only";\n\nexport default function Layout() {}',
      filename: "/app/layout.tsx",
    },
    {
      // Test that a page file with
      // `import "server-only", passes even
      // without a server suffix
      code: 'import "server-only";\n\nexport default function Page() {}',
      filename: "/app/page.tsx",
    },
    {
      // Test that a route file with
      // `import "server-only", passes even
      // without a server suffix
      code: 'import "server-only";\n\nexport const handler = () => {};',
      filename: "/api/route.ts",
    },
    {
      // Test that a file without
      // `import "server-only"` passes with no
      // server suffix
      code: 'console.log("No server-only import");',
      filename: "component.tsx",
    },
  ],
  invalid: [
    {
      // Test that a file with
      // `import "server-only" but no server
      // suffix fails
      code: 'import "server-only";\n\nconsole.log("Missing server suffix");',
      filename: "component.tsx",
      errors: [
        {
          message:
            "Files importing 'server-only' must have a .server.* suffix.",
        },
      ],
    },
    {
      // Test that a file with
      // `import "server-only" and a client
      // suffix fails
      code: 'import "server-only";\n\nexport default function ClientComponent() {}',
      filename: "component.client.tsx",
      errors: [
        {
          message:
            "Files importing 'server-only' must have a .server.* suffix.",
        },
      ],
    },
  ],
});
