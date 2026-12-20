"use strict";

const supportsClassStaticBlock = require("../../../helpers/supportsClassStaticBlock");

// The fixture uses a class static block, which older runtimes cannot parse.
module.exports = () => supportsClassStaticBlock();
