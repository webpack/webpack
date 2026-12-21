"use strict";

const { SourceProcessor } = require("../../../lib/css/syntax");

describe("CSS printer: escaped space ending an at-rule prelude", () => {
	for (const mode of ["beautify", "minify"]) {
		for (const source of ["@media@import\\ ", "@foo a\\ ;"]) {
			it(`keeps it under ${mode} (${JSON.stringify(source)})`, () => {
				const print = (css) =>
					new SourceProcessor().process(css, { mode }).code;
				const printed = print(source);

				expect(printed).toContain("\\ ;");
				expect(print(printed)).toBe(printed);
			});
		}
	}
});
