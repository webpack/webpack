import "./list.css";
import "./long.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

/**
 * Drop the whitespace around punctuation, which the minifier removes.
 * @param {string} text CSS text
 * @returns {string} text without that whitespace
 */
const squash = (text) => text.replace(/\s*([:;,{}()>+~])\s*/g, "$1");

it("should stop writing out a comma list of custom media once it is past the limit", () => {
	const css = squash(
		fs.readFileSync(path.join(__dirname, "bundle0.css"), "utf-8")
	);
	expect(css).toContain(squash("@media (--list)"));
	expect(css).toContain(squash(".after-list"));
});

it("should write out a long custom media used once when it fits the limit", () => {
	const css = squash(
		fs.readFileSync(path.join(__dirname, "bundle0.css"), "utf-8")
	);
	expect(css).not.toContain(squash("(--long)"));
	// The minifier drops the repeated `and (min-width: 1px)` terms.
	expect(css).toMatch(
		MINIMIZE
			? /@media\(min-width:1px\)\{\.long/
			: /@media\(min-width:1px\)and\(min-width:1px\)/
	);
	expect(css).toContain(squash(".after-long"));
});
