const fs = require("fs");
const path = require("path");

it("scopes a fragment when a filename function names the page in the base", () => {
	const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
	expect(html).toContain('id="scoped-target"');
	expect(html).toContain('href="#scoped-target"');
});
