"use strict";

const fs = require("fs");
const path = require("path");
const offers = require("./offers");

module.exports = {
	afterExecute(options) {
		/**
		 * @param {string} file an emitted file
		 * @returns {string} its text
		 */
		const read = (file) =>
			fs.readFileSync(path.join(options.output.path, file), "utf8");
		/** @type {Record<string, string>} */
		const emitted = {};
		for (const file of fs.readdirSync(options.output.path).sort()) {
			if (file.endsWith(".css")) emitted[file] = read(file);
		}
		// Named, so the merged case's numbered snapshots keep their numbers.
		expect(emitted).toMatchSnapshot("embedded-sources");

		// Each SVG `data:` URL is offered to the minimizer claiming SVG.
		const blank = ['svg:"<svg></svg>"'];
		const ascii = ['svg:"<svg>x</svg>"'];
		expect(offers).toEqual({
			offers: blank,
			answers: blank,
			"svg-declined": blank,
			"ascii-declined": ascii,
			"ascii-answers-non-ascii": ascii,
			"ascii-answers-ascii": ascii
		});

		// The `@charset` an answer brings shifts the map past it.
		/**
		 * @param {string} name a stylesheet's name
		 * @returns {string} its map's mappings
		 */
		const mappings = (name) => JSON.parse(read(`${name}.css.map`)).mappings;
		expect(mappings("ascii-answers-non-ascii")).toBe("iBAAA");
		expect(mappings("ascii-answers-ascii")).toBe("AAAA");
		expect(mappings("svg-non-ascii")).toBe("iBAAiB");
	}
};
