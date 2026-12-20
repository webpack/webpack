const fs = require("fs");
const path = require("path");

it("should call a handler installed by a module that cannot be asked", async () => {
	const lazy = await import("./lazy.js");
	expect(lazy.default).toBe("lazy");
	expect(global.__foreignHandlerCalled).toBe(true);
});

it("should keep the general dispatch rather than throwing on such a module", () => {
	const source = fs.readFileSync(
		path.join(__STATS__.outputPath, "runtime.js"),
		"utf8"
	);

	// a minimizer renames the runtime and its parameters, so match shapes
	const generalDispatch = /Object\.keys\(\s*[\w$]+\.f\s*\)/;
	const directCall = /[\w$]\.f\.require\(\s*[\w$]+\s*,\s*[\w$]+\s*\)/;
	expect(source).toMatch(generalDispatch);
	expect(source).not.toMatch(directCall);
});
