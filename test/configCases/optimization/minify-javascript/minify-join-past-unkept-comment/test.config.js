"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	findBundle(index, options) {
		return options.output.filename;
	},
	afterExecute(options) {
		const read = (file) =>
			fs.readFileSync(path.join(options[0].output.path, file), "utf8");
		expect(read("bundle0.js")).toMatch(/var url=[^;]+;if\(!url\)/);
		expect(read("bundle1.js")).toMatch(
			/var url;\s*\/\* kept banner \*\/\s*url=/
		);
	}
};
