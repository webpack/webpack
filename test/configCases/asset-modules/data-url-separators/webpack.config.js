"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "none",
	target: ["node", "es5"],
	output: { pathinfo: false },
	module: {
		rules: [
			{ mimetype: "text/plain", type: "asset/source" },
			{ mimetype: "text/csv", type: "asset/inline" }
		]
	}
};
