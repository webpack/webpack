const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

it("should preserve remote stylesheet links and bundle local stylesheets", () => {
	const html = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8"));
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8")).toMatchSnapshot();
	}
	expect(html).toContain("https://fonts.googleapis.com/css2?");
	expect(html).toContain('href="style/style.css"');
	expect(fs.existsSync(path.resolve(__dirname, "style/style.css"))).toBe(true);
	expect(fs.existsSync(path.resolve(__dirname, "script"))).toBe(false);
});
