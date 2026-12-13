import fs from "fs";
import path from "path";

// Assigns the public path and never reads it back.
__webpack_public_path__ = "/from-runtime/";

export const value = "assigned";

it("should ship the publicPath runtime module only where something reads it", () => {
	const file = path.join(
		__STATS__.children[__INDEX__].outputPath,
		__NAME__,
		"main.mjs"
	);
	const source = fs.readFileSync(file, "utf-8");
	// a minimizer renames the runtime and drops its comments, so there match
	// the code of the module that computes an `auto` public path
	const MINIMIZE = process.env.WEBPACK_TEST_MINIMIZE;
	const publicPathModule = MINIMIZE
		? /\.replace\(\/\^blob:/
		: /webpack\/runtime\/publicPath/;

	// The assignment itself survives either way.
	expect(source).toMatch(
		MINIMIZE
			? /[\w$]\.p\s*=\s*["'`]\/from-runtime\/["'`]/
			: /__webpack_require__\.p = "\/from-runtime\/"/
	);
	expect(publicPathModule.test(source)).toBe(__READS__);
});
