"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	afterExecute(options) {
		const original = fs.readFileSync(
			path.join(
				__dirname,
				"../../../fixtures/xml/scour-encoding-iso-8859-15/source.bin"
			)
		);
		const emitted = fs.readFileSync(
			path.join(options.output.path, "legacy.svg")
		);
		expect(emitted).toEqual(original);
	}
};
