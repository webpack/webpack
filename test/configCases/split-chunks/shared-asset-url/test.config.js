"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	/**
	 * @param {number} index index of the configuration
	 * @param {import("../../../../").Configuration} options the configuration
	 * @returns {string[]} the bundles of one page
	 */
	findBundle: (index, options) => {
		const output = /** @type {{ module: boolean, path: string }} */ (
			options.output
		);
		const names = output.module
			? ["first.mjs", "second.mjs"]
			: ["shared.js", "first.js", "second.js"];
		return (
			names
				.map((name) => `./${index}/${name}`)
				// An asset without a wrapper leaves the shared chunk no script.
				.filter((name) => fs.existsSync(path.join(output.path, name)))
		);
	}
};
