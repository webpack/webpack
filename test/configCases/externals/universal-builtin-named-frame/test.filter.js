"use strict";

const supportsProcessGetBuiltinModule = require("../../../helpers/supportsProcessGetBuiltinModule");

// the test bundle reads node builtins via process.getBuiltinModule (node 22.3+)
module.exports = () => supportsProcessGetBuiltinModule();
