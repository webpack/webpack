"use strict";

const { DefinePlugin } = require("../../../../");
const PlatformPlugin = require("../../../../lib/config/PlatformPlugin");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	plugins: [
		new PlatformPlugin({ node: true }),
		(compiler) => {
			compiler.hooks.afterEnvironment.tap("Test", () => {
				new DefinePlugin({
					PLATFORM: JSON.stringify(compiler.platform)
				}).apply(compiler);
			});
		}
	]
};
