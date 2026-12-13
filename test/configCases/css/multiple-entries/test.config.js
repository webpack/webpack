"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	findBundle() {
		return ["basic.js"];
	},
	afterExecute(options) {
		// Sort: readdirSync order is filesystem-dependent (differs on Bun).
		const files = fs
			.readdirSync(options.output.path)
			// The minimizer adds a license file beside each asset it extracts comments from.
			.filter((item) => !/stats/.test(item) && !item.endsWith(".LICENSE.txt"))
			.sort();

		expect(files).toMatchSnapshot();

		// The snapshots are of unminified output.
		if (process.env.WEBPACK_TEST_MINIMIZE) return;
		for (const file of files) {
			if (!/\.css/.test(file)) continue;

			expect(
				fs.readFileSync(path.join(options.output.path, file), "utf8")
			).toMatchSnapshot(file);
		}
	}
};
