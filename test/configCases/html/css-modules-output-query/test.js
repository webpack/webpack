const fs = require("fs");
const path = require("path");
const quoteAttributes = require("../_helpers/quoteAttributes");

it("scopes a fragment when the base matches the output filename and its query", () => {
	const html = quoteAttributes(fs.readFileSync(path.join(__dirname, "query.html"), "utf8"));
	expect(html).toContain('id="scoped-target"');
	expect(html).toContain('href="#scoped-target"');
});
