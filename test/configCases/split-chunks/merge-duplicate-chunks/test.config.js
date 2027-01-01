"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	findBundle() {
		return "./main.js";
	},
	afterExecute(options) {
		const outputPath = /** @type {string} */ (options.output.path);
		const files = fs
			.readdirSync(outputPath)
			.filter((file) => file.endsWith(".js"))
			.sort();
		/** @type {Map<string, string>} */
		const contents = new Map();
		/** @type {[string, string][]} */
		const duplicates = [];
		for (const file of files) {
			const content = fs.readFileSync(path.join(outputPath, file), "utf8");
			const existing = contents.get(content);
			if (existing) {
				duplicates.push([existing, file]);
			} else {
				contents.set(content, file);
			}
		}
		expect(duplicates).toEqual([]);
	}
};
