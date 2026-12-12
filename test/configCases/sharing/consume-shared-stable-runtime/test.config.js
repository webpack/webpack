"use strict";

const fs = require("fs");
const path = require("path");
const findOutputFiles = require("../../../helpers/findOutputFiles");

const regex = /^[^\n]*?\b(\d+):\s*\(\)/gm;

module.exports = {
	findBundle(i, options) {
		const runtime = findOutputFiles(options, /^runtime\.js$/)[0];
		const src = fs.readFileSync(
			path.join(options.output.path, runtime),
			"utf8"
		);

		// a minimizer renames the mapping and joins its lines, so there read
		// every handler the runtime keys by module id
		const block = process.env.WEBPACK_TEST_MINIMIZE
			? [src, src]
			: /(?:var|let|const) moduleToHandlerMapping = \{([\s\S]*?)^[^\n]*?\};/m.exec(
					src
				);
		expect(block).not.toBeNull();

		const ids = [];
		let match;
		const idRegex = process.env.WEBPACK_TEST_MINIMIZE
			? /\b(\d+):\s*\(\)\s*=>/g
			: regex;

		while ((match = idRegex.exec(block[1])) !== null) {
			ids.push(Number(match[1]));
		}

		expect(ids.length).toBeGreaterThan(0);

		const sorted = [...ids].sort((a, b) => a - b);
		expect(ids).toEqual(sorted);

		return [`./${runtime}`, `./${findOutputFiles(options, /^main\.js$/)[0]}`];
	}
};
