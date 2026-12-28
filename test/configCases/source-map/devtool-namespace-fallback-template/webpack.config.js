"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	devtool: "source-map",
	output: {
		devtoolNamespace: "library-[name]"
	}
};
