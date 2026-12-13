import fs from "fs";
import path from "path";
import asset from "./asset.txt";

it("should bake the wrapper's url and shed the public-path runtime", () => {
	expect(asset.endsWith("/asset.txt")).toBe(true);
	const source = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.mjs"),
		"utf8"
	);
	expect(source).toMatch(
		/\.exports\s*=\s*new URL\(["'`]\.\/asset\.txt["'`],\s*import\.meta\.url\)/
	);
	// The minimizer mangles the runtime name and folds this needle into a literal.
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(source).not.toContain(`${"__webpack_require__"}.p`);
	}
});
