const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

const page = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8"));

it("should inline the modulepreload polyfill when the environment lacks native support", () => {
	// `output.environment.modulePreload: false` → emit the ES5 fallback.
	// The minifier writes the IIFE as `!function(){…}()`
	expect(page).toMatch(
		/<script>(?:\(function\(\)\{|!function\(\)\{)[\s\S]*?modulepreload[\s\S]*?\}(?:\)\(\);|\(\));?<\/script>/
	);
	expect(page).toContain('<link rel="modulepreload" href="runtime.mjs">');
	// Exactly one polyfill per page, in <head>, before the body scripts.
	expect((page.match(/document\.createElement\(["'`]link["'`]\)\.relList/g) || []).length).toBe(1);
	const headEnd = page.indexOf("</head>");
	expect(page.search(/<script>(?:\(function|!function)/)).toBeLessThan(headEnd);
});
