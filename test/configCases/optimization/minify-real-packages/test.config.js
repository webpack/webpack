"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	// These builds include whole published libraries, unlike the small syntax cases.
	compileTimeout: 120000,
	findBundle(index, options) {
		return Object.keys(options.entry).map(
			(name) => `bundle${index}-${name}.js`
		);
	},
	afterExecute(options) {
		for (const name of Object.keys(options[0].entry)) {
			/**
			 * @param {number} index the preset's index
			 * @returns {string} the emitted bundle
			 */
			const read = (index) =>
				fs.readFileSync(
					path.join(options[index].output.path, `bundle${index}-${name}.js`),
					"utf8"
				);
			const original = read(0);
			for (let index = 1; index < options.length; index++) {
				expect(read(index)).not.toBe(original);
			}
		}
	}
};
