import { name } from "./pkg";
import { state } from "./state.js";

const fs = __non_webpack_require__("fs");

it("should run a module listed in sideEffects when its only used export is inlined", () => {
	expect(name).toBe("app");
	expect(state.setupRan).toBe(true);
	const generated = /** @type {string} */ (fs.readFileSync(__filename, "utf-8"));
	// Escaped, so this test's own source in the bundle does not match.
	expect(generated).toMatch(new RegExp('/\\* inlined export \\.name \\*/"app"'));
});
