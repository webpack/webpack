"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
const configs = [];

for (const exportType of ["link", "style", "text", "css-style-sheet"]) {
	for (const first of ["a", "c"]) {
		for (const late of [false, true]) {
			const i = configs.length;
			const uniqueName = `${exportType}-${first}-first${late ? "-late" : ""}`;
			configs.push({
				target: "web",
				mode: "development",
				devtool: false,
				entry:
					exportType === "link"
						? first === "a"
							? { main: "./link.js", a: "./a.css", c: "./c.css" }
							: { main: "./link.js", c: "./c.css", a: "./a.css" }
						: { main: `./${first}-first.js` },
				output: {
					uniqueName,
					filename: `bundle${i}-[name].js`,
					cssFilename: `bundle${i}-[name].css`
				},
				module: {
					rules: [
						{ test: /\.css$/, type: "css", parser: { exportType } },
						// Resolves `c.css` only after `b.css` resolved its import of `a.css`
						...(late ? [{ test: /c\.css$/, use: "./wait-loader.js" }] : [])
					]
				},
				plugins: [
					new webpack.DefinePlugin({
						CASE: {
							exportType: JSON.stringify(exportType),
							first: JSON.stringify(first),
							uniqueName: JSON.stringify(uniqueName)
						}
					})
				],
				node: { __dirname: false },
				experiments: { css: true }
			});
		}
	}
}

module.exports = configs;
