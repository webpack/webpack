it("should run", function() {});

it("should name define", function() {
	var fs = require("fs");
	var source = fs.readFileSync(__filename, "utf-8");

	// a minimizer drops the quotes and spaces it can, and folds a needle built
	// from literals, so a local function builds it
	const join = (...parts) => parts.join(".");
	expect(source).toMatch(
		process.env.WEBPACK_TEST_MINIMIZE
			? /window(?:\.clientContainer|\[["'`]clientContainer["'`]\])\.define\(\s*["'`]clientContainer["'`]\s*,/
			: join("window['clientContainer']", 'define("clientContainer",')
	);
});
