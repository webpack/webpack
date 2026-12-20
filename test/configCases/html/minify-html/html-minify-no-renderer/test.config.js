"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	afterExecute(options) {
		const [{ pages }] = options.optimization.minimizer;
		/** @type {Record<string, string>} */
		const emitted = {};
		for (const name of pages) {
			emitted[name] = fs.readFileSync(
				path.join(options.output.path, name),
				"utf8"
			);
		}
		expect(emitted).toMatchSnapshot("html-minify-no-renderer");
	}
};
