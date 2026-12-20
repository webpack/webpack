"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	afterExecute(options) {
		// The answer is printed in the body's place, the warning beside it.
		expect(
			fs.readFileSync(path.join(options.output.path, "a.css"), "utf8")
		).toBe(
			".a{background:url(data:image/svg+xml,<svg></svg>)}.b{background:url(data:text/css,a{color:red})}"
		);
	}
};
