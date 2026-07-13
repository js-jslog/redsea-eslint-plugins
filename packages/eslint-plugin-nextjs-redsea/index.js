const serverSuffixWhenImportServerOnly = require("./svr-server-suffix-when-import-server-only");
const importServerOnlyWhenNamedServerSuffix = require("./svr-import-server-only-when-named-server-suffix");
const importServerOnlyWhenImportsServerSuffix = require("./svr-import-server-only-when-imports-server-suffix");
const importServerOnlyWhenImportsServerPkg = require("./svr-import-server-only-when-imports-server-pkg");
const importServerOnlyAllRootNodes = require("./svr-import-server-only-all-root-nodes");
const clientOrBoundarySuffixWhenImportsClientSuffixOrHook = require("./clt-client-or-boundary-suffix-when-imports-client-suffix-or-hook");
const clientOrBoundarySuffixWhenImportsClientPkg = require("./clt-client-or-boundary-suffix-when-imports-client-pkg");
const useClientWhenBoundarySuffix = require("./clt-use-client-when-boundary-suffix");
const boundarySuffixWhenUseClient = require("./clt-boundary-suffix-when-use-client");
const importServerOnlyWhenImportsBoundarySuffix = require("./svr-import-server-only-when-imports-boundary-suffix");

const plugin = {
  rules: {
    "svr-server-suffix-when-import-server-only":
      serverSuffixWhenImportServerOnly,
    "svr-import-server-only-when-named-server-suffix":
      importServerOnlyWhenNamedServerSuffix,
    "svr-import-server-only-when-imports-server-suffix":
      importServerOnlyWhenImportsServerSuffix,
    "svr-import-server-only-when-imports-server-pkg":
      importServerOnlyWhenImportsServerPkg,
    "svr-import-server-only-all-root-nodes": importServerOnlyAllRootNodes,
    "clt-client-or-boundary-suffix-when-imports-client-suffix-or-hook":
      clientOrBoundarySuffixWhenImportsClientSuffixOrHook,
    "clt-client-or-boundary-suffix-when-imports-client-pkg":
      clientOrBoundarySuffixWhenImportsClientPkg,
    "clt-use-client-when-boundary-suffix": useClientWhenBoundarySuffix,
    "clt-boundary-suffix-when-use-client": boundarySuffixWhenUseClient,
    "svr-import-server-only-when-imports-boundary-suffix":
      importServerOnlyWhenImportsBoundarySuffix,
  },
};
module.exports = plugin;
