"use strict";

const path = require("path");
const { ProvideSharedPlugin } = require("../../../../").sharing;

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	resolve: {
		alias: {
			"pkg-obj": path.resolve(__dirname, "pkg-obj"),
			"pkg-arr": path.resolve(__dirname, "pkg-arr"),
			"pkg-str": path.resolve(__dirname, "pkg-str"),
			"pkg-explicit": path.resolve(__dirname, "pkg-explicit"),
			prefix: path.resolve(__dirname, "prefix")
		}
	},
	plugins: [
		new ProvideSharedPlugin({
			provides: {
				"pkg-obj": { version: "1.0.0" },
				"pkg-explicit": { shareKey: "custom-key", version: "3.0.0" },
				"prefix/": { version: "2.0.0" }
			}
		}),
		new ProvideSharedPlugin({
			provides: [
				"pkg-str",
				{
					"pkg-arr": {
						eager: true,
						version: "1.1.0"
					}
				}
			]
		})
	]
};
