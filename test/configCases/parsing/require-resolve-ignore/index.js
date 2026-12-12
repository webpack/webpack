const fs = require("fs");
const path = require("path");

it("should be able to ignore require.resolve()", () => {
	const source = fs.readFileSync(path.join(__dirname, "bundle1.js"), "utf-8");
	// a minimizer drops the comments and renames the local `require`
	const resolves = source.match(
		/\.resolve\(\s*(?:\/\*[^*]*\*\/\s*)?["'`]\.\/non-exists["'`]\s*\)/g
	);
	expect(resolves).toHaveLength(3);
	expect(source).toMatch(/\bcreateRequire\(\s*import\.meta\.url\s*\)\.resolve\(/);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(source).toMatch(`require.resolve(/* webpackIgnore: true */ "./non-exists")`);
		expect(source).toMatch(`createRequire(import.meta.url).resolve(/* webpackIgnore: true */ "./non-exists")`);
		expect(source).toMatch(`require.resolve(/* webpackIgnore: true */ "./non-exists")`);
	}
});
