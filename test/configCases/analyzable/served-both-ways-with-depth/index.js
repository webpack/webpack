import fs from "fs";
import path from "path";
import { url } from "./shared";

it("should give each asset the path right where it is read from", () => {
	expect(url.href).toContain("assets/asset.txt");

	const dir = __STATS__.outputPath;
	const read = (name) => fs.readFileSync(path.join(dir, name), "utf8");
	// The host fetched this one, so it is not under the public path yet.
	expect(read("bundle0.mjs")).toMatch(
		/new URL\((?:\/\* asset import \*\/ )?["'`]\.\/assets\/asset\.txt["'`]/
	);
	// The loader fetched this one through the public path, so the file is beside it.
	expect(read("shared_js.mjs")).toMatch(
		/new URL\((?:\/\* asset import \*\/ )?["'`]\.\/asset\.txt["'`]/
	);
	// The minimizer mangles runtime names and folds these needles into literals.
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(read("bundle0.mjs")).not.toContain(`${"__webpack_require__"}.p +`);
		expect(read("shared_js.mjs")).not.toContain(`${"__webpack_require__"}.p +`);
	}
});
