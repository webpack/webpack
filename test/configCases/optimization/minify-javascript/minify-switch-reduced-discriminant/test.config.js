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
			'switch(count-- >0?10:-0){case!0:return"ran"}return"skipped"'
		);
		expect(code).toContain('if((count-- >0?10:-0)===!0)return"ran"');
		expect(code).toContain(
			'switch(count-- >0?10:-0){case!0:return"ran";default:return"skipped"}'
		);
	}
};
