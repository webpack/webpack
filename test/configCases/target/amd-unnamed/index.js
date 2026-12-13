it("should run", function() {});

it("should pass an empty dependency array to define", function() {
	var fs = require("fs");
	var source = fs.readFileSync(__filename, "utf-8");

	// Without it, loaders such as Dojo scan the factory text for require("...")
	// a minimizer drops the quotes and spaces it can
	expect(source).toMatch(
		process.env.WEBPACK_TEST_MINIMIZE
			? /define\(\s*\[\]\s*,\s*(?:function\s*)?\(/
			: /define\(\[\], (function)?\(/
	);
});
