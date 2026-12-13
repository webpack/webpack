require.context('./test1', true, /\.less$/);
require('./test2/shared.less');

it("should contain only white", function() {
	const fs = require("fs");
	const path = require("path");

	const source = fs.readFileSync(path.join(__dirname, "light.css"), "utf-8");

	// a minimizer prints the shortest color and merges the two rules
	expect(source).toContain(".test1");
	expect(source).toContain(".test2");
	expect(source).toMatch(/white|#fff\b/);
	expect(source).not.toMatch(/black|#000\b/);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(source.match(/white/g)).toHaveLength(2);
	}
});
