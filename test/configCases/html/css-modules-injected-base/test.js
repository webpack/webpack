const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

it("should leave a link to the page's file under an injected <base> as written", () => {
	const page = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8"));
	expect(page).toContain('<base href="https://example.com/other/">');
	expect(page).toContain('<div id="page_html-style-1-help">one</div>');
	expect(page).toContain('<a href="page.html#help">two</a>');
	expect(page).toContain('<a href="#help">three</a>');
});

it("should use the authored base when it prevents base injection", () => {
	const page = quoteAttributes(fs.readFileSync(path.resolve(__dirname, "authored.html"), "utf-8"));
	expect(page).toMatch(/<base href(="")?>/);
	expect(page).not.toContain("https://example.com/other/");
	expect(page).toContain('<a href="#authored_html-style-1-help">Link</a>');
});
