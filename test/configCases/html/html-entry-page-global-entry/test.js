const fs = require("fs");
const path = require("path");

it("should keep the asset factory a global entry's startup code requires", () => {
	const files = fs.readdirSync(__dirname);
	expect(files).toContain("page.html");
	expect(files).toContain("page.js");

	require("./page.js");
	expect(window.__startupImage).toMatch(/image\.bin$/);
});
