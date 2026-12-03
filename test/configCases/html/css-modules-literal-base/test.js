const fs = require("fs");
const path = require("path");

it("scopes a fragment when the base names the literal output filename", () => {
	const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
	expect(html).toContain('id="scoped-target"');
	expect(html).toContain('href="#scoped-target"');
});
