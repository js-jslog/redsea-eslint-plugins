module.exports = {
  meta: {
    type: "problem",
    docs: {
      description:
        "enforce specific file naming for files importing/exporting hooks",
      category: "Best Practices",
      recommended: false,
    },
    messages: {
      invalidFileName:
        "Files importing/exporting hooks or other .client files should have a suffix of `.client.*` or `.boundary.*`",
    },
    schema: [],
  },
  create(context) {
    const fileName = context.filename;
    const importExportRegex = /^use[A-Z]/;

    function checkNode(node) {
      if (node.specifiers) {
        for (const specifier of node.specifiers) {
          if (importExportRegex.test(specifier.local.name)) {
            if (
              !/\.client\..+$/.test(fileName) &&
              !/\.boundary\..+$/.test(fileName)
            ) {
              context.report({
                node,
                messageId: "invalidFileName",
              });
            }
            break;
          }
        }
      }
      if (node.source && /\.client$/.test(node.source.value)) {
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
      ImportDeclaration: checkNode,
      ExportNamedDeclaration: checkNode,
    };
  },
};
