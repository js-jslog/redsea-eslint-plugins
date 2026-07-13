module.exports = {
  meta: {
    type: "problem",
    docs: {
      description: "enforce import 'server-only' at the top of .server.* files",
      category: "Possible Errors",
      recommended: false,
    },
    fixable: "code",
    schema: [],
  },
  create(context) {
    const filename = context.filename;
    const serverFilePattern = /\.server\..+$/;

    if (!serverFilePattern.test(filename)) {
      return {};
    }

    return {
      Program(node) {
        const firstNode = node.body[0];

        if (
          !firstNode ||
          firstNode.type !== "ImportDeclaration" ||
          firstNode.source.value !== "server-only"
        ) {
          context.report({
            node,
            message:
              "Files with a .server.* suffix must have 'import \"server-only\"' at the top.",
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
