module.exports = {
  meta: {
    type: "problem",
    docs: {
      description:
        "enforce 'import \"server-only\"' or 'use server' at the top if a file imports or exports a module with a .server.* suffix",
      category: "Possible Errors",
      recommended: false,
    },
    fixable: "code",
    schema: [],
  },
  create(context) {
    return {
      Program(node) {
        const importStatements = node.body.filter(
          (statement) => statement.type === "ImportDeclaration",
        );
        const exportStatements = node.body.filter(
          (statement) => statement.type === "ExportNamedDeclaration",
        );
        const hasServerOnlyImport = importStatements.some(
          (statement) => statement.source.value === "server-only",
        );
        const importsServerFile = importStatements.some((statement) =>
          /\.server$/.test(statement.source.value),
        );
        const exportsServerFile = exportStatements.some(
          (statement) =>
            statement.source && /\.server$/.test(statement.source.value),
        );
        const firstStatement = node.body[0];
        const hasUseServerDirective =
          firstStatement !== undefined &&
          firstStatement.type === "ExpressionStatement" &&
          firstStatement.expression.type === "Literal" &&
          firstStatement.expression.value === "use server";

        if (
          (importsServerFile || exportsServerFile) &&
          !hasServerOnlyImport &&
          !hasUseServerDirective
        ) {
          context.report({
            node,
            message:
              "Files importing or exporting a module with a .server.* suffix must have 'import \"server-only\"' or 'use server' at the top.",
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
