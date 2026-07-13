const pkgExportServerWhenImportsServerSuffix = require("./svr-pkg-export-server-when-imports-server-suffix");
const pkgExportClientWhenImportsClientSuffix = require("./clt-pkg-export-client-when-imports-client-suffix");

const plugin = {
  rules: {
    "svr-pkg-export-server-when-imports-server-suffix":
      pkgExportServerWhenImportsServerSuffix,
    "clt-pkg-export-client-when-imports-client-suffix":
      pkgExportClientWhenImportsClientSuffix,
  },
};
module.exports = plugin;
