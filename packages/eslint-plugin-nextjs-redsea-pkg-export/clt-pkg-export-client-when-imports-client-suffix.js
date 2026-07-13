module.exports = {
  meta: {
    type: "problem",
    docs: {
      description:
        "enforce export names ending with /client when importing .client.js files in package.json",
      category: "Best Practices",
      recommended: false,
    },
    messages: {
      invalidExportName:
        "Export '{{exportName}}' imports a .client.js file but does not end with /client",
    },
    schema: [],
  },
  create(context) {
    const filename = context.filename;

    // Only run on package.json files
    if (!filename.endsWith("package.json")) {
      return {};
    }

    function checkExportsProperty(node) {
      // node.value is the exports object
      const valueType = node.value.type;
      if (
        valueType !== "ObjectExpression" &&
        valueType !== "JSONObjectExpression"
      ) {
        return;
      }

      // Iterate through each export entry
      for (const exportEntry of node.value.properties) {
        if (
          exportEntry.type !== "Property" &&
          exportEntry.type !== "JSONProperty"
        ) {
          continue;
        }

        const exportName =
          exportEntry.key.type === "Literal" ||
          exportEntry.key.type === "JSONLiteral"
            ? exportEntry.key.value
            : exportEntry.key.name;

        // Check if this export has an import
        // field
        const exportValueType = exportEntry.value.type;
        if (
          exportValueType === "ObjectExpression" ||
          exportValueType === "JSONObjectExpression"
        ) {
          for (const prop of exportEntry.value.properties) {
            const propType = prop.type;
            const keyType = prop.key.type;
            const valueType = prop.value.type;

            if (
              (propType === "Property" || propType === "JSONProperty") &&
              (keyType === "Literal" || keyType === "JSONLiteral") &&
              prop.key.value === "import" &&
              (valueType === "Literal" || valueType === "JSONLiteral") &&
              typeof prop.value.value === "string"
            ) {
              const importPath = prop.value.value;

              // Check if import ends with
              // .client.js
              if (/\.client\.js$/.test(importPath)) {
                // Export name must end with
                // /client
                if (!/\/client$/.test(exportName)) {
                  context.report({
                    node: exportEntry,
                    messageId: "invalidExportName",
                    data: {
                      exportName,
                    },
                  });
                }
              }
            }
          }
        }
      }
    }

    return {
      // For JavaScript files (just the unit test
      // file)
      "Program > ExpressionStatement > ObjectExpression > Property[key.value='exports']":
        checkExportsProperty,
      // For JSON files with jsonc-eslint-parser
      "Program > JSONExpressionStatement > JSONObjectExpression > JSONProperty[key.value='exports']":
        checkExportsProperty,
    };
  },
};
