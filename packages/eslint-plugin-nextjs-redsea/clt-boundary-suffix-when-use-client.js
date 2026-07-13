module.exports = {
  meta: {
    type: "problem",
    docs: {
      description:
        'enforce files with "use client" directive to have a .boundary.* suffix',
      category: "Possible Errors",
      recommended: false,
    },
    fixable: null,
    schema: [],
  },
  create(context) {
    return {
      Program(node) {
        const firstNode = node.body[0];

        if (
          firstNode &&
          firstNode.type === "ExpressionStatement" &&
          firstNode.expression.type === "Literal" &&
          firstNode.expression.value === "use client"
        ) {
          const filename = context.filename;
          const boundaryFilePattern = /\.boundary\..+$/;

          if (
            !boundaryFilePattern.test(filename) &&
            !filename.endsWith("/error.tsx")
          ) {
            context.report({
              node: firstNode,
              message:
                'Files with "use client" directive must have a .boundary.* suffix.',
            });
          }
        }
      },
    };
  },
};
