it("should run", function() {});

it("should name define", function() {
	var fs = require("fs");
	var source = fs.readFileSync(__filename, "utf-8");

	// a minimizer drops the quotes and spaces it can
	expect(source).toMatch(
		/window(?:\.clientContainer|\[["'`]clientContainer["'`]\])\.define\(\s*["'`]clientContainer["'`]\s*,/
	);
});
