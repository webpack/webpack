import fs from "fs";
import path from "path";

import { value } from "./sibling";

it("should run the entry module", () => {
	expect(value).toBe("sibling");
});

it("should ship the startup helper only where the startup calls it", () => {
	const runtime = fs.readFileSync(
		path.join(
			__STATS__.children[__INDEX__].outputPath,
			__NAME__,
			"runtime.js"
		),
		"utf8"
	);

	// a minimizer renames the runtime and drops its comments, so match the
	// helper's definition
	expect(/[\w$]\.X\s*=/.test(runtime)).toBe(__AWAITED__);
});
