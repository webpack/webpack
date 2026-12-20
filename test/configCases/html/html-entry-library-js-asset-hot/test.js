const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

it("should keep the JS asset of an HTML entry exposed as a library", () => {
	const files = fs.readdirSync(__dirname);

	expect(files).toContain("page.html");
	expect(files).toContain("page.js");

	const html = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8"));
	// `page.js` is the library asset; the script takes its own url's name.
	expect(html).toMatch(/<script src="script\.js">/);
	expect(files).toContain("script.js");

	// The hint keeps the page's own library asset and adds the extracted one.
	expect(html).toMatch(/<link rel="preload" as="script" href="page\.js">/);
	expect(html).toMatch(/<link rel="preload" as="script" href="script\.js">/);

	// The library hands back the page markup.
	expect(require("./page.js")).toContain("<title>HTML entry exposed as a library</title>");
	// The page the script carries under HMR is not what the script exports.
	expect(require("./script.js")).toBe("html-entry-script");
});
