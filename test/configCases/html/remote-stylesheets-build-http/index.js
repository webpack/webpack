const fs = require("fs");
const path = require("path");
const quoteAttributes = require("../_helpers/quoteAttributes");

it("should bundle remote stylesheets when HTTP builds are enabled", () => {
	const html = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8"));
	const sheet = fs.readFileSync(path.resolve(__dirname, "print.css"), "utf-8");
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8")).toMatchSnapshot();
		expect(sheet).toMatchSnapshot();
	}
	expect(html).toContain('<link rel="stylesheet" href="print.css">');
	expect(html).not.toContain("https://");
	expect(sheet).toMatch(/body\s*\{\s*background:\s*(?:black|#000);?\s*\}/);
});
