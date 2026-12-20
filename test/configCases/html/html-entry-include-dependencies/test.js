const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

it("should keep the JS asset of an entry that includes more than its page", () => {
	const files = fs.readdirSync(__dirname);

	expect(files).toContain("page.html");
	expect(files).toContain("main.js");
	expect(files).toContain("script.js");

	// The entry is not the page alone, so it keeps the entry filename and the
	// extracted script is named after the page's file.
	const main = fs.readFileSync(path.resolve(__dirname, "main.js"), "utf-8");
	expect(main).toContain("included");

	const script = fs.readFileSync(path.resolve(__dirname, "script.js"), "utf-8");
	expect(script).toContain("html-entry-script");

	const html = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8"));
	expect(html).toMatch(/<script src="script\.js">/);
});
