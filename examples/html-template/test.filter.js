"use strict";

const supportsObjectHasOwn = require("../../test/helpers/supportsObjectHasOwn");

// `eta` reads its templates with `Object.hasOwn`.
module.exports = () => supportsObjectHasOwn();
