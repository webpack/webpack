"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	module: {
		parser: {
			html: {
				template: (source, { emitWarning, emitError }) => {
					emitWarning("template warning");
					emitError("template error");
					return source;
				}
			}
		}
	},
	optimization: {
		emitOnErrors: true
	},
	experiments: {
		html: true
	}
};
