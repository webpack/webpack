"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	output: {
		module: true
	},
	externals: {
		external: "import #external"
	}
};
