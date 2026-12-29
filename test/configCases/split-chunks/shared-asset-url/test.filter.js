"use strict";

const supportsGlobalThis = require("../../../helpers/supportsGlobalThis");

// The bundles target `es2022` and read `globalThis`.
module.exports = () => supportsGlobalThis();
