const fs = require("fs");
const path = require("path");

it("should leave a link to the page's file under an injected <base> as written", () => {
	const page = fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8");
	expect(page).toContain('<base href="https://example.com/other/">');
	expect(page).toContain('<div id="page_html-style-1-help">one</div>');
	expect(page).toContain('<a href="page.html#help">two</a>');
	expect(page).toContain('<a href="#help">three</a>');
});

it("should use the authored base when it prevents base injection", () => {
	const page = fs.readFileSync(path.resolve(__dirname, "authored.html"), "utf-8");
	expect(page).toContain('<base href="">');
	expect(page).not.toContain("https://example.com/other/");
	expect(page).toContain('<a href="#authored_html-style-1-help">Link</a>');
});
