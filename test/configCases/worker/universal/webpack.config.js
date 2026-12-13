"use strict";

const minifiedFlag = require("../_helpers/minifiedFlag");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	plugins: [minifiedFlag()],
	output: { module: true },
	target: ["web", "node"]
};
