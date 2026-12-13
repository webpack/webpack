const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

it("should emit an error when the template option returns a non-string", () => {
	const html = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8"));
	// The error is a comment, which the minifier removes
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(html).toMatch(/<!--\s*webpack error:/);
		expect(html).toContain("must return a string");
	}
});
