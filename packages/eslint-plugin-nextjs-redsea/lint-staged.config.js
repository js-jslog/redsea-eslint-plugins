const path = require("path");
const fs = require("fs");

const formatStagedFiles = (filenames) => {
  const filteredFilenames = filenames.filter((f) => {
    return !fs.lstatSync(f).isSymbolicLink();
  });

  if (filteredFilenames.length === 0) return 'echo "No files to format"';

  return `prettier --write ${filteredFilenames
    .map((f) => path.relative(process.cwd(), f))
    .join(" ")}`;
};

const eslintStagedFiles = (filenames) => {
  return `eslint ${filenames.map((f) => path.relative(process.cwd(), f)).join(" ")}`;
};

const testStagedFiles = (filenames) => {
  return `jest --findRelatedTests --passWithNoTests ${filenames.join(" ")}`;
};

module.exports = {
  // Note: Of the associated functions:
  // - `prettier --write` does NOT observe
  //   .prettierignore (only in glob matches)
  // - `eslint` does observe the `ignorePatterns`
  //   config in `.eslintrc`
  // - `jest --findRelatedTestes` observes
  //   testPathIgnorePatterns (unverified)
  //
  // Therefore, because of prettier, file type
  // filtering must be done at the lint-staged
  // level, here.
  "*.{js,json}": [formatStagedFiles, eslintStagedFiles, testStagedFiles],
  "!*.{js,json}": [formatStagedFiles, testStagedFiles],
};
