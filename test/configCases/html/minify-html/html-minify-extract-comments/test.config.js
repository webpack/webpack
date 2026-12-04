"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	afterExecute(options) {
		const [{ handed, pages }] = options.optimization.minimizer;
		/** @type {Record<string, string>} */
		const emitted = {};
		for (const name of pages) {
			for (const file of [name, `${name}.LICENSE.txt`]) {
				const target = path.join(options.output.path, file);
				if (fs.existsSync(target)) {
					emitted[file] = fs.readFileSync(target, "utf8");
				}
			}
		}
		expect(emitted).toMatchSnapshot("html-minify-extract-comments");

		// A predicate is handed each comment's text and where it starts.
		expect(handed).toEqual([
			{ value: "! a ", line: 1, col: 0 },
			{ value: " b ", line: 3, col: 1 },
			{ value: " c ", line: 3, col: 20 }
		]);
		// A nested document's comments are its own, whatever the page extracts.
		expect(emitted["nested-document.html.LICENSE.txt"]).toBe("<!--! top -->\n");
		// IE's `@cc_on` is a comment `comments` keeps, so none is extracted.
		expect(emitted["cc-on.html.LICENSE.txt"]).toBeUndefined();
		expect(emitted["kinds.function.html.LICENSE.txt"]).toBe("<!--! one -->\n");
	}
};
