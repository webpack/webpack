"use strict";

const { SharePlugin } = require("../../../../").sharing;

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	plugins: [
		new SharePlugin({
			shared: {
				comparators: {
					requiredVersion: ">=2.0.0-beta.1 <3.0.0",
					singleton: true,
					strictVersion: true
				},
				hyphen: {
					requiredVersion: "2.0.0-beta.1 - 2",
					singleton: true,
					strictVersion: true
				},
				"next-major": {
					requiredVersion: ">=2.0.0-beta.1 <3.0.0",
					singleton: true,
					strictVersion: true
				}
			}
		})
	]
};
