"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	afterExecute(options) {
		const code = fs.readFileSync(
			path.join(options.output.path, "bundle0.js"),
			"utf8"
		);
		expect(code).toContain(
			"function outer(t,y,log){if(t){if(y)throw`b`}else log(`a`)}"
		);
		expect(code).toContain(
			"function negated(t,y,log){if(!t)log(`a`);else if(y)throw`b`}"
		);
	}
};
