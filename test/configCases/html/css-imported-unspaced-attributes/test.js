const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

it("should copy unspaced script attributes onto the stylesheet link", () => {
	const extracted = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8"));
	const linkTag = extracted.match(/<link rel="stylesheet"[^>]*>/)[0];
	expect(linkTag).toContain(' nonce="test-nonce"');
	expect(linkTag).toContain(' crossorigin="anonymous"');
	expect(linkTag).toContain(' referrerpolicy="origin"');
	expect(linkTag).not.toContain('""');
});
