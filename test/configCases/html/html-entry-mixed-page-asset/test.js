const fs = require("fs");
const path = require("path");

it("should keep the asset factory a mixed entry's JavaScript requires", () => {
	const files = fs.readdirSync(__dirname);
	expect(files).toContain("page.html");
	expect(files).toContain("mixed.js");
	expect(files).toContain("image.bin");
	expect(files).not.toContain("page.js");

	require("./mixed.js");
	expect(window.__mixedImage).toBe("/public/image.bin");
});
