"use strict";

const fs = require("fs");
const path = require("path");

/** @import { RawSourceMap } from "webpack-sources" */
/** @import { Configuration } from "../../../../" */

module.exports = {
	/**
	 * @param {number} index configuration index
	 * @param {Configuration} options configuration
	 * @returns {string[]} bundle filenames
	 */
	findBundle(index, options) {
		const output = /** @type {NonNullable<Configuration["output"]>} */ (
			options.output
		);
		return ["alpha", "beta", "gamma"].map((name) =>
			/** @type {string} */ (output.filename).replace("[name]", name)
		);
	},
	/**
	 * @param {Configuration[]} configurations configurations
	 * @returns {void}
	 */
	afterExecute(configurations) {
		for (const configuration of configurations) {
			const output = /** @type {NonNullable<Configuration["output"]>} */ (
				configuration.output
			);
			for (const name of ["alpha", "beta", "gamma"]) {
				const namespace =
					output.devtoolNamespace === "library-fixed" ? "fixed" : name;
				const bundle = fs.readFileSync(
					path.join(
						/** @type {string} */ (output.path),
						/** @type {string} */ (output.filename).replace("[name]", name)
					),
					"utf8"
				);
				/** @type {string[]} */
				const sources = [];
				const pattern =
					configuration.devtool === "eval"
						? /sourceURL=(webpack:\/\/[^\\\n"]+)/g
						: /sourceMappingURL=data:application\/json;charset=utf-8;base64,([A-Za-z0-9+/=]+)/g;
				let match;
				while ((match = pattern.exec(bundle))) {
					if (configuration.devtool === "eval") {
						sources.push(match[1]);
					} else {
						const map = /** @type {RawSourceMap} */ (
							JSON.parse(Buffer.from(match[1], "base64").toString("utf8"))
						);
						sources.push(...map.sources);
					}
				}
				expect(sources.map((source) => source.split("?", 1)[0]).sort()).toEqual(
					[
						`webpack://library-${namespace}/./index.js`,
						`webpack://library-${namespace}/./shared.js`
					]
				);
			}
		}
	}
};
