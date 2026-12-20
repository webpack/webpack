const fs = require("fs");
const path = require("path");

it("should keep the runtime of a configured data URL page another entry depends on", () => {
	const files = fs.readdirSync(__dirname);
	expect(files).toContain("page.html");
	expect(files).toContain("page.js");
	expect(files).toContain("main.js");

	require("./page.js");
	require("./main.js");
	expect(window.__mainRan).toMatch(/image\.bin$/);
});
