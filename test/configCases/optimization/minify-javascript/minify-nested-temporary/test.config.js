"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	afterExecute(options) {
		const code = fs.readFileSync(
			path.join(options.output.path, "bundle0.js"),
			"utf8"
		);
		// Each temporary goes with its write, wherever its conditional stands.
		expect(code).toContain(".inner?.value??`none`");
		expect(code).toContain(".given??`default`");
		expect(code).not.toContain("_a");
		expect(code).not.toContain("_b");
	}
};
