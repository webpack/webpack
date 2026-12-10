"use strict";

/** @import { Configuration } from "../../../../" */

/**
 * @param {false | "base64"} encoding data URL encoding option
 * @returns {Configuration} webpack configuration
 */
const createConfig = (encoding) => ({
	module: {
		rules: [
			{
				test: /\.svg$/,
				type: "asset/inline",
				generator: {
					dataUrl: {
						encoding
					}
				}
			}
		]
	}
});

/** @type {Configuration[]} */
module.exports = [createConfig(false), createConfig("base64")];
