it("should do something", () => {
	const fs = require("fs");
	const source = fs
		.readFileSync(__dirname + "/module.js", "utf-8")
		// a minimizer leaves a pointer to the extracted license comments first
		.replace(/^\/\*! For license information please see [^*]+\*\/\n/, "");
	expect(source).toMatch(
		/^\(Array\.isArray\(self(?:\[\"webpackChunksomething\"\]|\.webpackChunksomething)\)/
	);
});

if (Math.random() < 0) import(/* webpackChunkName: "module" */ "./module");
