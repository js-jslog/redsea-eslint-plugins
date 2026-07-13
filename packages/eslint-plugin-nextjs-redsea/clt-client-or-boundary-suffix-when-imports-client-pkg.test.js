const rule = require("./clt-client-or-boundary-suffix-when-imports-client-pkg");
const { RuleTester } = require("eslint");

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2023, sourceType: "module" },
});

ruleTester.run("clt-client-or-boundary-suffix-when-imports-client-pkg", rule, {
  valid: [
    {
      // Test that a correctly named client file
      // which imports a /client package passes
      code: 'import { something } from "dependency/client";',
      filename: "component.client.tsx",
    },
    {
      // Test that a correctly named boundary file
      // which imports a /client package passes
      code: 'import { something } from "dependency/client";',
      filename: "component.boundary.tsx",
    },
    {
      // Test that a correctly named client file
      // which exports from a /client package
      // passes
      code: 'export { something } from "dependency/client";',
      filename: "component.client.tsx",
    },
    {
      // Test that a correctly named boundary file
      // which exports from a /client package
      // passes
      code: 'export { something } from "dependency/client";',
      filename: "component.boundary.tsx",
    },
    {
      // Test that a file importing from a package
      // not ending with /client can have any name
      code: 'import { something } from "dependency";',
      filename: "component.tsx",
    },
    {
      // Test that a file importing from a package
      // ending with /server can have any name
      code: 'import { something } from "dependency/server";',
      filename: "component.tsx",
    },
    {
      // Test that a file with dynamic import
      // of /client package with .client. suffix
      // passes
      code: 'async function load() { const module = await import("dependency/client"); }',
      filename: "component.client.tsx",
    },
    {
      // Test that a file with dynamic import
      // of /client package with .boundary. suffix
      // passes
      code: 'async function load() { const module = await import("dependency/client"); }',
      filename: "component.boundary.tsx",
    },
    {
      // Test that a file with dynamic import
      // not ending with /client passes
      code: 'async function load() { const module = await import("dependency/server"); }',
      filename: "component.tsx",
    },
  ],
  invalid: [
    {
      // Test that a file importing from a /client
      // package but not named with a suffix fails
      code: 'import { something } from "dependency/client";',
      filename: "component.tsx",
      errors: [{ messageId: "invalidFileName" }],
    },
    {
      // Test that a file exporting from a /client
      // package but not named with a suffix fails
      code: 'export { something } from "dependency/client";',
      filename: "component.tsx",
      errors: [{ messageId: "invalidFileName" }],
    },
    {
      // Test that a file with .server. suffix
      // importing from /client fails
      code: 'import { something } from "dependency/client";',
      filename: "component.server.tsx",
      errors: [{ messageId: "invalidFileName" }],
    },
    {
      // Test with a different package structure
      code: 'import { hooks } from "@company/ui-lib/client";',
      filename: "utils.ts",
      errors: [{ messageId: "invalidFileName" }],
    },
    {
      // Test that a file with dynamic import
      // of /client package without proper suffix
      // fails
      code: 'async function load() { const module = await import("dependency/client"); }',
      filename: "component.tsx",
      errors: [{ messageId: "invalidFileName" }],
    },
  ],
});
