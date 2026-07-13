module.exports = {
  meta: {
    type: "problem",
    docs: {
      description:
        "enforce specific file naming for files importing/exporting from packages ending with /client",
      category: "Best Practices",
      recommended: false,
    },
    messages: {
      invalidFileName:
        "Files importing/exporting from packages ending with /client should have a suffix of `.client.*` or `.boundary.*`",
    },
    schema: [],
  },
  create(context) {
    const fileName = context.filename;

    function checkImport(node) {
      if (node.source && /\/client$/.test(node.source.value)) {
        if (
          !/\.client\..+$/.test(fileName) &&
          !/\.boundary\..+$/.test(fileName)
        ) {
          context.report({
            node,
            messageId: "invalidFileName",
          });
        }
      }
    }

    function checkDynamicImport(node) {
      // Check for dynamic imports
      if (
        node.source.type === "Literal" &&
        typeof node.source.value === "string" &&
        /\/client$/.test(node.source.value)
      ) {
        if (
          !/\.client\..+$/.test(fileName) &&
          !/\.boundary\..+$/.test(fileName)
        ) {
          context.report({
            node,
            messageId: "invalidFileName",
          });
        }
      }
    }

    return {
      ImportDeclaration: checkImport,
      ExportNamedDeclaration: checkImport,
      ImportExpression: checkDynamicImport,
    };
  },
};
