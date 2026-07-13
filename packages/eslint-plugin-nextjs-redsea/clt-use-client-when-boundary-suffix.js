module.exports = {
  meta: {
    type: "problem",
    docs: {
      description:
        'enforce "use client" directive at the top of .boundary.* files',
      category: "Possible Errors",
      recommended: false,
    },
    fixable: "code",
    schema: [],
  },
  create(context) {
    const filename = context.filename;
    const boundaryFilePattern = /\.boundary\..+$/;

    if (!boundaryFilePattern.test(filename)) {
      return {};
    }

    return {
      Program(node) {
        const firstNode = node.body[0];

        if (
          !firstNode ||
          firstNode.type !== "ExpressionStatement" ||
          firstNode.expression.type !== "Literal" ||
          firstNode.expression.value !== "use client"
        ) {
          context.report({
            node,
            message:
              'Files with a .boundary.* suffix must have a "use client" directive at the top.',
            fix(fixer) {
              return fixer.insertTextBeforeRange([0, 0], '"use client";\n\n');
            },
          });
        }
      },
    };
  },
};
