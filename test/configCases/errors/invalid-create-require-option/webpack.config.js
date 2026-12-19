"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	module: {
		parser: {
			javascript: {
				// the schema takes any string, the parser only "<name> from <module>"
				createRequire: "createRequire"
			}
		}
	}
};
