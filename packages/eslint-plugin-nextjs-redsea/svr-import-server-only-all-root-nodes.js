module.exports = {
  meta: {
    type: "problem",
    docs: {
      description:
        "enforce 'import \"server-only\"' at the top of specific files",
      category: "Possible Errors",
      recommended: false,
    },
    fixable: "code",
    schema: [],
  },
  create(context) {
    const filename = context.filename;
    const targetFiles = ["page.tsx", "layout.tsx", "route.ts"];

    if (!targetFiles.includes(filename.split("/").pop())) {
      return {};
    }

    return {
      Program(node) {
        const importStatements = node.body.filter(
          (statement) => statement.type === "ImportDeclaration",
        );
        const hasServerOnlyImport = importStatements.some(
          (statement) => statement.source.value === "server-only",
        );

        if (!hasServerOnlyImport) {
          context.report({
            node,
            message:
              "Files named page.tsx, layout.tsx, or route.ts must have 'import \"server-only\"' at the top.",
            fix(fixer) {
              return fixer.insertTextBeforeRange(
                [0, 0],
                'import "server-only";\n\n',
              );
            },
          });
        }
      },
    };
  },
};
