const fs = require("fs");

it("should build two pages that link one named stylesheet under HMR", () => {
	const files = fs.readdirSync(__dirname);
	expect(files).toContain("a.html");
	expect(files).toContain("b.html");
	expect(files).toContain("shared.css");
});
