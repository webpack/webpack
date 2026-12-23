"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	context: path.resolve(__dirname, "../../async-module/cycle-added"),
	output: { module: true, chunkFormat: "module" }
};
