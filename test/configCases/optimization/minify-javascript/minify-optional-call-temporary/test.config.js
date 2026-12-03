"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	afterExecute(options) {
		const code = fs.readFileSync(
			path.join(options.output.path, "bundle0.js"),
			"utf8"
		);
		// The temporary goes with its write: its reads print as `?.` and `??`.
		expect(code).toContain(".callback?.call(");
		expect(code).toContain(".value??`none`");
		expect(code).not.toContain("_a");
	}
};
