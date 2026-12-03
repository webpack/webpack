const fs = require("fs");
const path = require("path");

it("scopes a fragment when the base matches the output filename and its query", () => {
	const html = fs.readFileSync(path.join(__dirname, "query.html"), "utf8");
	expect(html).toContain('id="scoped-target"');
	expect(html).toContain('href="#scoped-target"');
});
