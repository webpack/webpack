const fs = require("fs");
const path = require("path");

it("should externalize electron built-ins as node-commonjs when ESM is unsupported", () => {
	const content = fs.readFileSync(
		path.resolve(__dirname, "externals.mjs"),
		"utf-8"
	);
	// electron 10 has no ESM, so built-ins must be required, not imported
	expect(content).not.toMatch(/from\s*["'`]electron["'`]/);
	// a minimizer renames the created require and may change the quotes
	const required = (name) =>
		process.env.WEBPACK_TEST_MINIMIZE
			? new RegExp(`\\b[\\w$]+\\(\\s*["'\`]${name}["'\`]\\s*\\)`)
			: `__WEBPACK_EXTERNAL_createRequire_require("${name}")`;
	expect(content).toMatch(required("electron"));
	expect(content).toMatch(required("app"));
});
