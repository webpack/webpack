"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	afterExecute(options) {
		// The merged case gives each part its own bundle, so the stylesheet is
		// read by extension rather than by a fixed name.
		const dir = options.output.path;
		const file = fs.readdirSync(dir).find((name) => name.endsWith(".css"));
		const css = fs.readFileSync(path.join(dir, file), "utf8");

		// The invalid shorthand is left as written, its longhand beside it.
		expect(css).toContain(".a{font:16px/bogus serif;line-height:2}");

		// A shorthand an engine reads still takes the line height in.
		expect(css).toContain("font:16px/2 serif");
		expect(css).toContain("font:italic 16px/2 serif");
	}
};
