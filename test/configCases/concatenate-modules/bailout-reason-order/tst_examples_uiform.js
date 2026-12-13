const fs = require("fs");
const path = require("path");

it("should list the modules of a bailout reason in a stable order", () => {
	require("./vendors").UiSelectButton();
	require("./vendors").UiSelectButton2();
	// a minimizer extracts the `/*!` pathinfo comments into `*.LICENSE.txt`
	const file = process.env.WEBPACK_TEST_MINIMIZE
		? "vendors.js.LICENSE.txt"
		: "vendors.js";
	const source = fs.readFileSync(path.join(__dirname, file), "utf-8");
	const reason = /uuid\.js is runtime-dependent referenced by these modules: (.*) \*\//.exec(
		source
	)[1];
	const modules = reason.match(/\.\/vendors\/\w+\.js/g);
	// sorted by module identifier, which the loader prefixes for `select.js`
	expect(modules).toEqual([
		"./vendors/select.js",
		"./vendors/index.js",
		"./vendors/select2.js"
	]);
});
