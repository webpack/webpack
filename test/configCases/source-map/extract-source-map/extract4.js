"use strict";

const fs = require("fs");

require("./test4");

it("should extract source map - 4", () => {
	const fileData = fs.readFileSync(__filename + ".map").toString("utf-8");
	const { sources } = JSON.parse(fileData);
	// WHY: the minifier keeps only sources its tokens map to; line 2, column 1
	// of test4.js maps into antd, the other antd sources go unmapped.
	if (process.env.WEBPACK_TEST_MINIMIZE) {
		expect(sources.some((source) => source.startsWith("webpack:///antd/"))).toBe(true);
	} else {
		expect(sources.includes("webpack:///antd/./components/button/index.tsx")).toBe(true);
	}
});
