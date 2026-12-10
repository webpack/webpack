const fs = require("fs");
const path = require("path");
const quoteAttributes = require("../_helpers/quoteAttributes");

it("keeps the source-based fragment behavior for a content-hashed filename", () => {
	const filename = fs.readdirSync(__dirname).find(
		(name) => name.startsWith("page.") && name.endsWith(".html")
	);
	if (filename === undefined) throw new Error("Missing emitted HTML page");
	const html = quoteAttributes(
		fs.readFileSync(path.join(__dirname, filename), "utf8")
	);
	expect(html).toContain('id="scoped-target"');
	expect(html).toContain('href="#scoped-target"');
	expect(html).not.toContain("__WEBPACK_HTML_FRAGMENT__");
});
