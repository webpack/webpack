const fs = require("fs");
const path = require("path");

it("should escape `%` in the url of each file but not in its name", () => {
	const manifest = JSON.parse(
		fs.readFileSync(path.join(__dirname, "manifest.json"), "utf-8")
	);

	expect(manifest.assets["main.js"].file).toBe("/cdn/bundle%2550.js");
	expect(manifest.entrypoints.main.imports).toEqual(["main.js"]);
	expect(fs.existsSync(path.join(__dirname, "bundle%50.js"))).toBe(true);
});
