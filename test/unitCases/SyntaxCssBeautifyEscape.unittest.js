"use strict";

const { SourceProcessor } = require("../../lib/css/syntax");

const print = (css) =>
	new SourceProcessor().process(css, { mode: "beautify" }).code;

describe("CSS beautify with a comment before a hex escape", () => {
	for (const source of ["a/**/\\a{", "a/**/\\a~{"]) {
		it(`is idempotent for ${JSON.stringify(source)}`, () => {
			const printed = print(source);
			expect(print(printed)).toBe(printed);
		});
	}
});
