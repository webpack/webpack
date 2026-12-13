export * from "./a";
import fs from "fs";
import path from "path";

const generated = /** @type {string} */ (fs.readFileSync(__filename, "utf-8"));

it("should render inlined re-exported const as a literal in the library surface", () => {
	expect(generated).not.toMatch(/\{"value":\{"kind":/);
	// the exported binding holds the literal, under any name a minimizer picks
	const surface =
		/([\w$]+)\s*=\s*\(?(?:\/\*[^*]*\*\/)?\s*["'`]1["'`]\)?[\s\S]*export\s*\{([^}]*)\}/.exec(
			generated
		);
	expect(surface).not.toBe(null);
	const specifiers = surface[2].split(",").map((specifier) => specifier.trim());
	expect(specifiers).toContain(surface[1] === "b" ? "b" : `${surface[1]} as b`);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(generated).toMatch(
			/const __webpack_exports__b = \(\/\* inlined export \.b \*\/"1"\);/
		);
		expect(generated).toMatch(/export \{[^}]*\b__webpack_exports__b as b\b/);
	}
});
