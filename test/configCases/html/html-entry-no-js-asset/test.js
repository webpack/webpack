const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

it("should not emit a JS copy of the page for an HTML entry", () => {
	const files = fs.readdirSync(__dirname);

	expect(files).toContain("page.html");
	expect(files).toContain("script.js");

	// `script.js` is the script the parser split out of the page — it takes the
	// entry's filename, which no copy of the markup occupies any more.
	const js = fs.readFileSync(path.resolve(__dirname, "script.js"), "utf-8");
	expect(js).toContain("html-entry-script");
	expect(js).not.toContain("<!DOCTYPE html>");

	const html = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8"));
	expect(html).toMatch(/<script src="script\.js">/);
});
