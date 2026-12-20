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
	// a minimizer renames the runtime and drops its comments, so match the
	// code of the module that computes an `auto` public path
	const publicPathModule = /\.replace\(\/\^blob:/;

	// The assignment itself survives either way.
	expect(source).toMatch(/[\w$]\.p\s*=\s*["'`]\/from-runtime\/["'`]/);
	expect(publicPathModule.test(source)).toBe(__READS__);
});
