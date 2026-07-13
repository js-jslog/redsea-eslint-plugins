module.exports = {
  meta: {
    type: "problem",
    docs: {
      description:
        "enforce files with 'import \"server-only\"' to have a .server.* suffix",
      category: "Possible Errors",
      recommended: false,
    },
    fixable: null,
    schema: [],
  },
  create(context) {
    return {
      ImportDeclaration(node) {
        if (node.source.value === "server-only") {
          const filename = context.filename;
          const serverFilePattern = /\.server\..+$/;

          if (
            !serverFilePattern.test(filename) &&
            !filename.endsWith("/layout.tsx") &&
            !filename.endsWith("/page.tsx") &&
            !filename.endsWith("/route.ts")
          ) {
            context.report({
              node,
              message:
                "Files importing 'server-only' must have a .server.* suffix.",
            });
          }
        }
      },
    };
  },
};
