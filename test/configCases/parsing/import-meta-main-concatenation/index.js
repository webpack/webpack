import fs from "fs";
import { isMain, readMain } from "./dep";

it("should answer import.meta.main statically in a concatenated inner module", () => {
	expect(isMain).toBe(false);
	expect(readMain()).toBe(false);
});

it("should scope-hoist a module that only reads import.meta.main", () => {
	const bundle = fs.readFileSync(__filename, "utf-8");
	// spelled in parts so this assertion is not itself a match; a local
	// function, so a minimizer can't fold the needle into one literal
	const join = (...parts) => parts.join("");
	// a minimizer renames the runtime, so there match its shape
	if (process.env.WEBPACK_TEST_MINIMIZE) {
		expect(bundle).not.toMatch(/[\w$]\.c\[/);
	} else {
		expect(bundle).not.toContain(join("__webpack_require__", ".c["));
	}
});
