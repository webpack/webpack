"use strict";

const { SourceProcessor } = require("../../lib/css/syntax");

describe("css minify gradient direction reversal", () => {
	const processor = new SourceProcessor();

	/**
	 * @param {string} css input stylesheet
	 * @returns {string} minified stylesheet
	 */
	const minify = (css) => processor.process(css, { mode: "minify" }).code;

	/** @type {[string, string][]} */
	const cases = [
		[
			".a{background:linear-gradient(to top,blue,red 100%)}",
			".a{background:linear-gradient(red,blue)}"
		],
		[
			".a{background:linear-gradient(0deg,blue,red 100%)}",
			".a{background:linear-gradient(red,blue)}"
		],
		[
			".a{background:linear-gradient(to top,blue,green,red 100%)}",
			".a{background:linear-gradient(red,green,blue)}"
		],
		[
			".a{background:linear-gradient(to top,#000,#fff 100%)}",
			".a{background:linear-gradient(#fff,#000)}"
		],
		[
			".a{background:linear-gradient(to top,rgb(0,0,255),rgb(255,0,0) 100%)}",
			".a{background:linear-gradient(red,#00f)}"
		],
		[
			".a{background:repeating-linear-gradient(to top,blue,red 100%)}",
			".a{background:repeating-linear-gradient(red,blue)}"
		],
		[
			".a{background:linear-gradient(to top,blue,50%,red 100%)}",
			".a{background:linear-gradient(0deg,blue,50%,red)}"
		],
		[
			".a{background:linear-gradient(to top,blue 0%,red 100%)}",
			".a{background:linear-gradient(0deg,blue 0%,red)}"
		],
		[
			".a{background:linear-gradient(to top,blue,red 50% 100%)}",
			".a{background:linear-gradient(0deg,blue,red 50% 100%)}"
		]
	];

	for (const [input, expected] of cases) {
		it(`minifies ${input} idempotently in one pass`, () => {
			const pass1 = minify(input);
			expect(pass1).toBe(expected);
			expect(minify(pass1)).toBe(pass1);
		});
	}
});
