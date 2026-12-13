import "./style.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

it("should declare the encoding the chunk is written in, not the module's label", () => {
	const css = fs.readFileSync(path.join(__dirname, "bundle0.css"), "utf-8");
	expect(css).not.toMatch(/ISO-8859-15/i);
	// The minimizer declares `@charset` only where the text needs one, and the
	// `\00e9` escape keeps this one ASCII.
	if (MINIMIZE) {
		expect(css).not.toContain("@charset");
	} else {
		expect(css.startsWith('@charset "UTF-8";\n')).toBe(true);
		expect(css.match(/@charset/g)).toEqual(["@charset"]);
	}
});
