"use strict";

const { DefinePlugin, config } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	plugins: [
		new config.PlatformPlugin({ node: true }),
		(compiler) => {
			compiler.hooks.afterEnvironment.tap("Test", () => {
				new DefinePlugin({
					PLATFORM: JSON.stringify(compiler.platform)
				}).apply(compiler);
			});
		}
	]
};
