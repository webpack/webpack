const fs = require("fs");

it("should give a page-only entry no script of its own for a global entry", () => {
	const files = fs.readdirSync(__dirname);
	expect(files).toContain("page.html");
	expect(files).toContain("image.bin");
	// The page loads no script, so a global entry's startup code would run
	// nowhere: it goes to the scripts a page loads, and this page has none.
	expect(files).not.toContain("page.js");
});
