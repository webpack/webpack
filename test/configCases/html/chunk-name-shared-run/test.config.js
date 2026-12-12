"use strict";

const fs = require("fs");
const path = require("path");
const quoteAttributes = require("../_helpers/quoteAttributes");

module.exports = {
	findBundle() {
		return ["main.js"];
	},
	afterExecute(options) {
		const dir = options.output.path;
		const read = (file) => fs.readFileSync(path.join(dir, file), "utf8");
		// Only `main.js` runs here, so read what the pages would load.
		const pair = read("pair.js");
		expect(pair).toMatch(/\.pairFirst\s*=/);
		expect(pair).toMatch(/\.pairSecond\s*=/);
		for (const page of ["a.html", "b.html"]) {
			expect(quoteAttributes(read(page))).toMatch(/<script[^>]*src="pair\.js"/);
		}
	}
};
