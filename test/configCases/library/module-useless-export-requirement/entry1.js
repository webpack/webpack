const getFile = () => {
	const fs = __non_webpack_require__("fs");
	return fs.readFileSync(__filename, "utf-8");
};

const RuntimeGlobals_Exports = "__webpack_exports__";
const reg = new RegExp("(?:var|let|const)\\s" + RuntimeGlobals_Exports + "\\s=");

it("should compile and run", () => {
	const content = getFile();
	// When CJS (self reference) bundle to esm, entry module won't be inlined,
	// also `__webpack_exports__` should be rendered because we will generate default export of `__webpack_exports__`
	// a minimizer renames `__webpack_exports__`, which stays the default export
	if (__non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE) {
		expect(content).toMatch(/\bexport\s+default\s+[\w$]+\s*;?\s*$/);
	} else {
		expect(content).toMatch(reg);
	}
});

module.exports = {
	name: "foo"
};
