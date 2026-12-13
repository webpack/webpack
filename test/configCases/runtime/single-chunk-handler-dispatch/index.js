const fs = require("fs");
const path = require("path");

it("should load a content-hashed chunk through the single handler", async () => {
	const lazy = await import("./lazy.js");
	expect(lazy.default).toBe("lazy");
});

it("should call the one chunk handler directly next to a hash-dependent sibling", () => {
	const source = fs.readFileSync(
		path.join(__STATS__.outputPath, "runtime.js"),
		"utf8"
	);

	// a minimizer renames the runtime and its parameters, so match shapes
	const generalDispatch = /Object\.keys\(\s*[\w$]+\.f\s*\)/;
	const directCall = /[\w$]\.f\.require\(\s*[\w$]+\s*,\s*[\w$]+\s*\)/;
	expect(source).toMatch(directCall);
	expect(source).not.toMatch(generalDispatch);
	// The sibling that made this hash-dependent still emits a real hash, not the
	// pre-hash placeholder the early read sees.
	expect(source).not.toMatch(/\.xxxxxxxx\.js/);
});
