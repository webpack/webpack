const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

const deep = "(".repeat(50000);

it("should leave the inline styles the CSS parser failed on as written", () => {
	const html = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8"));
	expect(html).toMatch(/\.ok\s*\{\s*color\s*:\s*green\s*\}/);
	expect(html).toContain(`<style>.deep { b: ${deep} }</style>`);
	expect(html).toContain(`<div style="b: ${deep}">`);
	expect(html).toContain(`<svg><style>.svg { b: ${deep} }</style></svg>`);
});
