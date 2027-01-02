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
			"for(let value of values){var last=value,limit=5;log.push(limit)}"
		);
		expect(code).toMatch(
			/for\(var log=\[\],i=0;(?:i<3|3>i);i\+\+\)\{var last=i,step=2;log\.push\(step\)\}/
		);
		expect(code).toContain(
			"for(let key in object){var last=key,marker=`seen`;log.push(marker)}"
		);
	}
};
