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

	// Built at runtime so the needles are not source string literals here.
	const handlers = `${"__webpack_require__"}.f`;
	// a minimizer renames the runtime and its parameters, so there match shapes
	const MINIMIZE = process.env.WEBPACK_TEST_MINIMIZE;
	const generalDispatch = MINIMIZE
		? /Object\.keys\(\s*[\w$]+\.f\s*\)/
		: `Object.keys(${handlers})`;
	const directCall = MINIMIZE
		? /[\w$]\.f\.require\(\s*[\w$]+\s*,\s*[\w$]+\s*\)/
		: `${handlers}.require(chunkId, promises)`;
	expect(source).toMatch(generalDispatch);
	expect(source).not.toMatch(directCall);
});
