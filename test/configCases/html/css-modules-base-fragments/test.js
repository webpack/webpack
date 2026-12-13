const fs = require("fs");
const path = require("path");
const quoteAttributes = require("../_helpers/quoteAttributes");

for (const name of ["external", "relative", "ignored", "late", "rescan", "data", "unicode-space", "vbscript-base", "query"]) {
	it(`should preserve fragments redirected by the ${name} base`, () => {
		const html = quoteAttributes(
			fs.readFileSync(path.resolve(__dirname, `${name}.html`), "utf8")
		);
		expect(html).toContain('id="scoped-target"');
		expect(html).toContain('<a href="#target">');
	});
}

for (const name of ["empty", "hash", "self", "file", "template", "noscript", "target", "invalid", "data-base", "javascript-base"]) {
	it(`should scope local fragments with the ${name} base`, () => {
		const html = quoteAttributes(
			fs.readFileSync(path.resolve(__dirname, `${name}.html`), "utf8")
		);
		expect(html).toContain('id="scoped-target"');
		expect(html).toContain('<a href="#scoped-target">');
	});
}

it("should keep rewriting local ID references and CSS fragment URLs under a base", () => {
	const html = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "external.html"), "utf8"));
	expect(html).toContain('for="scoped-target"');
	expect(html).toContain('aria-labelledby="scoped-target"');
	expect(html).toContain('fill="url(#scoped-target)"');
	expect(html).toContain('href="#target" xlink:href="#target"');
	// The minifier decodes the references, so only an unminified page keeps them
	expect(html).toContain(
		process.env.WEBPACK_TEST_MINIMIZE
			? '<a href="#target">Encoded</a>'
			: '<a href="&#35;t&#97;rget">Encoded</a>'
	);
});
