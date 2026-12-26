"use strict";

const { ProvidePlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	experiments: { deferImport: true },
	optimization: { minimize: false, moduleIds: "named" },
	plugins: [new ProvidePlugin({ PROVIDED: "./common.js?provided" })]
};
