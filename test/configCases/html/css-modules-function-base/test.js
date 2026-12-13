const fs = require("fs");
const path = require("path");
const quoteAttributes = require("../_helpers/quoteAttributes");

it("scopes a fragment when a filename function names the page in the base", () => {
	const html = quoteAttributes(fs.readFileSync(path.join(__dirname, "index.html"), "utf8"));
	expect(html).toContain('id="scoped-target"');
	expect(html).toContain('href="#scoped-target"');
});
