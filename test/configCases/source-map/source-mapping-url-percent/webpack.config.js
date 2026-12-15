"use strict";

const { DefinePlugin, SourceMapDevToolPlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

// A tool resolving `sourceMappingURL` decodes `%50` to `P`, so the map's own `%` is
// written as `%25`; a `publicPath` the user wrote is kept as is.

/** @type {(publicPath: string | undefined) => Configuration} */
const config = (publicPath) => {
	const index = publicPath ? 1 : 0;
	const prefix = publicPath || "";
	return {
		target: "web",
		mode: "development",
		devtool: false,
		node: { __dirname: false },
		externalsPresets: { node: true },
		output: {
			filename: `bundle${index}%50.js`,
			cssFilename: `bundle${index}%50.css`
		},
		experiments: { css: true },
		plugins: [
			new SourceMapDevToolPlugin({ filename: "[file].map", publicPath }),
			new DefinePlugin({
				SCRIPT: JSON.stringify(`bundle${index}%50.js`),
				STYLESHEET: JSON.stringify(`bundle${index}%50.css`),
				EXPECTED_SCRIPT_MAP_URL: JSON.stringify(
					`${prefix}bundle${index}%2550.js.map`
				),
				EXPECTED_STYLESHEET_MAP_URL: JSON.stringify(
					`${prefix}bundle${index}%2550.css.map`
				)
			})
		]
	};
};

module.exports = [config(undefined), config("https://cdn.example/a%20b/")];
