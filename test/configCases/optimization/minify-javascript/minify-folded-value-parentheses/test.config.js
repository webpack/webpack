"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	afterExecute(options) {
		const code = fs.readFileSync(
			path.join(options.output.path, "bundle0.js"),
			"utf8"
		);
		expect(code).toContain("(1/0)[0]");
		expect(code).toContain("delete(void 0)[0]");
		expect(code).toContain("new(void 0)");
		expect(code).toContain("(void 0).x");
		expect(code).toContain("(-1).x");
		expect(code).toContain("(!0).x");
		expect(code).toContain("(()=>1).x");
		expect(code).toContain("extends(void 0)");
	}
};
