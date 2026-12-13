"use strict";

const minifiedFlag = require("../_helpers/minifiedFlag");

/** @import { Configuration } from "../../../../" */

// A worker's hint fires its `<link>` from chunk startup, naming the same file the
// call site does — so the public path and chunk-filename map stay out of the bundle.

/** @type {Configuration} */
module.exports = {
	plugins: [minifiedFlag()],
	output: { module: true },
	target: ["web", "node"]
};
