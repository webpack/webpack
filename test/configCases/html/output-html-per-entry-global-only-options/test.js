const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

const html = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "a.html"), "utf-8"));

it("entry-level inline is not applied", () => {
	expect(html).toMatch(/<script[^>]* src="a\.js">/i);
	expect(html).not.toContain("__WEBPACK_HTML_INLINE__");
});
