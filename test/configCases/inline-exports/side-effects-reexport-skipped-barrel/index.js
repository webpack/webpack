import { name } from "./pkg/app.js";
import { state } from "./state.js";

const fs = __non_webpack_require__("fs");

it("should run a module listed in sideEffects when its inlined export is re-exported through a barrel", () => {
	expect(name).toBe("app");
	expect(state.setupRan).toBe(true);
	expect(state.appRan).toBe(true);
	const generated = /** @type {string} */ (fs.readFileSync(__filename, "utf-8"));
	// Escaped, so this test's own source in the bundle does not match.
	expect(generated).toMatch(new RegExp('/\\* inlined export \\.name \\*/"app"'));
});
