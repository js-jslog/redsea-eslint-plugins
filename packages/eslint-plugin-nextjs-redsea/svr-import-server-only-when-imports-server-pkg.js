module.exports = {
  meta: {
    type: "problem",
    docs: {
      description:
        "enforce 'import \"server-only\"' or 'use server' at the top if a file imports or exports a package module ending with /server",
      category: "Possible Errors",
      recommended: false,
    },
    fixable: "code",
    schema: [],
  },
  create(context) {
    let hasServerOnlyImport = false;
    let importsServerPackage = false;
    let exportsServerPackage = false;
    let hasDynamicServerImport = false;

    function trackImportDeclaration(node) {
      if (node.source.value === "server-only") {
        hasServerOnlyImport = true;
      }
      if (/\/server$/.test(node.source.value)) {
        importsServerPackage = true;
      }
    }

    function trackExportDeclaration(node) {
      if (node.source && /\/server$/.test(node.source.value)) {
        exportsServerPackage = true;
      }
    }

    function trackDynamicImport(node) {
      if (
        node.source.type === "Literal" &&
        typeof node.source.value === "string" &&
        /\/server$/.test(node.source.value)
      ) {
        hasDynamicServerImport = true;
      }
    }

    function checkProgram(node) {
      const firstStatement = node.body[0];
      const hasUseServerDirective =
        firstStatement !== undefined &&
        firstStatement.type === "ExpressionStatement" &&
        firstStatement.expression.type === "Literal" &&
        firstStatement.expression.value === "use server";

      if (
        (importsServerPackage ||
          exportsServerPackage ||
          hasDynamicServerImport) &&
        !hasServerOnlyImport &&
        !hasUseServerDirective
      ) {
        context.report({
          node,
          message:
            "Files importing or exporting a package module ending with /server must have 'import \"server-only\"' or 'use server' at the top.",
          fix(fixer) {
            return fixer.insertTextBeforeRange(
              [0, 0],
              'import "server-only";\n\n',
            );
          },
        });
      }
    }

    return {
      ImportDeclaration: trackImportDeclaration,
      ExportNamedDeclaration: trackExportDeclaration,
      ImportExpression: trackDynamicImport,
      "Program:exit": checkProgram,
    };
  },
};
