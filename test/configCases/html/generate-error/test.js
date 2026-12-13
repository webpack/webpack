const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

it("should emit an HTML error comment when the module build fails", () => {
	const html = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8"));
	// The minifier drops comments, the error comment included
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(html).toMatch(/<!--\s*webpack error:/);
	}
	expect(html).not.toContain("<error>");
});
