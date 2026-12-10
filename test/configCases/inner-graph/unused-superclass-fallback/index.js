import { used } from "./classes";

const generated = /** @type {string} */ (
	__non_webpack_require__("fs").readFileSync(__filename, "utf-8")
);

it("should replace the superclass of unused classes with a class", () => {
	expect(used).toBe("used");
	// Split so this file's own source doesn't match.
	const fallback = "null && (" + "Base) || class {})";
	// a minimizer drops the unused classes with their fallback
	if (!__non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE) {
		expect(generated.split(fallback)).toHaveLength(3);
	}
});
