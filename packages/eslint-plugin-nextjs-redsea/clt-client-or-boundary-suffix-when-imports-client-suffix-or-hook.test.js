const rule = require("./clt-client-or-boundary-suffix-when-imports-client-suffix-or-hook"); // Replace with actual path
const { RuleTester } = require("eslint");

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2023, sourceType: "module" },
});

ruleTester.run(
  "clt-client-or-boundary-suffix-when-imports-client-suffix-or-hook",
  rule,
  {
    valid: [
      {
        // Test that a correctly named client file
        // which imports a hook passes. Note it is
        // the name of the import rather than the
        // filename which is important here.
        code: 'import { useSomething } from "./use-something1";',
        filename: "component.client.tsx",
      },
      {
        // Test that a correctly named client file
        // which imports a hook file using the
        // Rullion naming pattern for neverthrow
        // Result returning functions passes
        code: 'import { useIt_somethingRz } from "./useit_something1-rz;"',
        filename: "something.client.ts",
      },
      {
        // Test that a correctly named client file
        // which imports a client file passes.
        // Note it is the filename which is
        // important this time.
        code: 'import { somethingElse } from "./somethingelse1.client";',
        filename: "component.client.tsx",
      },
      {
        // Test that a correctly named boundary
        // file which imports a hook passes.
        // Although this is not the right pattern
        // for a boundary file. Note it is the
        // name of the import rather than the
        // filename which is important here.
        code: 'export { useSomething } from "./use-something2";',
        filename: "component.boundary.tsx",
      },
      {
        // Test that a correctly named boundary
        // file which imports a hook file using
        // the Rullion naming pattern for
        // neverthrow Result returning functions
        // passes.
        // Although this is not the right pattern
        // for a boundary file.
        code: 'import { useIt_somethingRz } from "./useit_something2-rz";',
        filename: "something.boundary.ts",
      },
      {
        // Test that a correctly named boundary
        // file which imports a client file
        // passes.
        // Although this is not the right pattern
        // for a boundary file.
        code: 'import { somethingElse } from "./somethingelse2.client";',
        filename: "component.boundary.tsx",
      },
      {
        // Test that a correctly named boundary
        // file which imports a client file
        // passes.
        code: 'export { Component } from "./component1.client";',
        filename: "component.boundary.tsx",
      },
      {
        // Test that an isomorphic file can be
        // named without the suffix
        code: 'import { somethingElse } from "./utils1";',
        filename: "utils.ts",
      },
      {
        // Test that there is still room for
        // improvement in the rule. If you name
        // a file with a hook form then you should
        // be forced to call it a client or
        // boundary. But currently you are not. In
        // practice this probably isn't a problem
        // because to be a hook in the first place
        // you are going to have to import another
        // hook which in itself will trigger this
        // rule.
        code: "export const useThing = () => {};",
        filename: "use-thing.ts",
      },
      {
        // Test that it's possible to name a file
        // with the client suffix even if it's not
        // doing anything detecably clientish.
        // The linter can't claim to detect all
        // sources of client bound logic, so it is
        // the developers responsibility to do so.
        code: 'import { somethingElse } from "./somethingelse.client";',
        filename: "component.client.tsx",
      },
    ],
    invalid: [
      {
        // Test that a file importing a hook, but
        // not named with a suffix fails
        code: 'import { useSomething } from "./somewhere";',
        filename: "component.tsx",
        errors: [{ messageId: "invalidFileName" }],
      },
      {
        // Test that a file importing a hook with
        // the Rullion naming pattern for
        // neverthrow Result returning functions,
        // but not named with a suffix fails
        code: 'import { useIt_somethingRz } from "./somewhere";',
        filename: "component.tsx",
        errors: [{ messageId: "invalidFileName" }],
      },
      {
        // Test that a file importing a client
        // file, but not named with a suffix fails
        code: 'import { somewhere } from "./somewhere.client";',
        filename: "component.tsx",
        errors: [{ messageId: "invalidFileName" }],
      },
    ],
  },
);
