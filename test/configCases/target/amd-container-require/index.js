it("should run", function() {});

it("should name require", function() {
	var fs = nodeRequire("fs");
	var source = fs.readFileSync(__filename, "utf-8");

	// a minimizer drops the quotes and spaces it can
	expect(source).toMatch(
		process.env.WEBPACK_TEST_MINIMIZE
			? /window(?:\.clientContainer|\[["'`]clientContainer["'`]\])\.require\(\s*\[[^\]]*\]\s*,\s*(?:function\s*)?\(/
			: /window\['clientContainer'\]\.require\(\[[^\]]*\], (function)?\(/
	);
});
