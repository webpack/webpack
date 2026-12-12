const fs = require("fs");
const path = require("path");

it("should be able to ignore require()", () => {
	const source = fs.readFileSync(path.join(__dirname, "bundle1.js"), "utf-8");
	// a minimizer drops the comments, so match the call it leaves
	const call = (file) =>
		new RegExp(`\\brequire\\(\\s*(?:\\/\\*[^*]*\\*\\/\\s*)?["'\`]\\./${file}["'\`]\\s*\\)`);
	expect(source).toMatch(call("other2\\.js"));
	expect(source).not.toMatch(call("other3\\.js"));
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(source).toMatch(`require(/* webpackIgnore: true */ "./other2.js")`);
		expect(source).not.toMatch(`require(/* webpackIgnore: false */ "./other3.js")`);
	}
});
