"use strict";

const supportsRequireInModule = require("../../../helpers/supportsRequireInModule");

// `output.module` emits `import { createRequire } from "module"` for the
// commonjs externals, which Node.js 10 doesn't provide
module.exports = () => supportsRequireInModule();
