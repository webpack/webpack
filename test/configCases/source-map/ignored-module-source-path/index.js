const fs = require("fs");
const path = require("path");

it("should name ignored modules without absolute paths in source maps", () => {
	const map = JSON.parse(
		fs.readFileSync(path.join(__dirname, "bundle.js.map"), "utf8")
	);
	const ignoredSources = map.sources
		.filter((source) => source.includes("ignored"))
		.sort();
	expect(ignoredSources).toEqual([
		"webpack:///ignored|./.|./ignored-local",
		"webpack:///ignored|./.|ignored-module",
		"webpack:///ignored|./sub|../ignored-parent",
		"webpack:///ignored|./sub|ignored-module"
	]);
});

it("should emit identical source maps from different directories", () => {
	const firstMap = fs.readFileSync(
		path.join(__dirname, "..", "a", "bundle.js.map"),
		"utf8"
	);
	const secondMap = fs.readFileSync(
		path.join(__dirname, "..", "b", "bundle.js.map"),
		"utf8"
	);
	expect(firstMap).toBe(secondMap);
});
