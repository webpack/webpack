import fs from "fs";
import { load } from "./shared";

it("should load the shared import() as its entry's chunking allows", async () => {
	expect((await load()).default).toBe(42);
	const source = fs.readFileSync(__filename, "utf-8");
	// joined in a call: a minimizer folds a constant concatenation into one literal
	const needle = (...parts) => parts.join("");
	const marker = needle("ASYNC_", "MODULE_MARKER");
	expect(source.includes(marker)).toBe(__filename.endsWith("no-async-chunks.js"));
	// a minimizer drops the comment; `process` is no global on the web target
	if (!__non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE) {
		if (__filename.endsWith("no-async-chunks.js")) {
			expect(source).toContain("This is the" + " async module");
		} else {
			expect(source).not.toContain("This is the" + " async module");
		}
	}
});
