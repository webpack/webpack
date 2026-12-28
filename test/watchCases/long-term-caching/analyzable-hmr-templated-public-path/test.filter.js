"use strict";

const supportsRequireInModule = require("../../../helpers/supportsRequireInModule");

// The ES module output imports `createRequire`, which Node.js 10 lacks
module.exports = () => supportsRequireInModule();
