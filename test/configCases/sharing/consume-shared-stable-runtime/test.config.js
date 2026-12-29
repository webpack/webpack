"use strict";

const fs = require("fs");
const path = require("path");
const findOutputFiles = require("../../../helpers/findOutputFiles");

const regex = /^[^\n]*?(?:"([^"\n]+)"|\b(\d+)):\s*\(\)/gm;

/**
 * Orders ids as the runtime does: numbers before strings, each by value.
 * @param {string | number} a an id
 * @param {string | number} b another id
 * @returns {number} their order
 */
const compareIds = (a, b) => {
	if (typeof a !== typeof b) return typeof a < typeof b ? -1 : 1;
	if (a < b) return -1;
	return a > b ? 1 : 0;
};

module.exports = {
	// The case reads the code webpack generates.
	unminified: true,
	findBundle(i, options) {
		const runtime = findOutputFiles(options, /^runtime\.js$/)[0];
		const src = fs.readFileSync(
			path.join(options.output.path, runtime),
			"utf8"
		);

		const block =
			/(?:var|let|const) moduleToHandlerMapping = \{([\s\S]*?)^[^\n]*?\};/m.exec(
				src
			);
		expect(block).not.toBeNull();

		const ids = [];
		let match;

		while ((match = regex.exec(block[1])) !== null) {
			ids.push(match[1] !== undefined ? match[1] : Number(match[2]));
		}

		expect(ids.length).toBeGreaterThan(0);

		const sorted = [...ids].sort(compareIds);
		expect(ids).toEqual(sorted);

		return [`./${runtime}`, `./${findOutputFiles(options, /^main\.js$/)[0]}`];
	}
};
