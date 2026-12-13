import "./style.css";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

it("should skip a conditional @import of a stylesheet it is already inside", () => {
	const css = fs.readFileSync(path.join(__dirname, "bundle0.css"), "utf-8");
	expect(css.match(/\.self\s*\{/g)).toHaveLength(1);
	expect(css.match(/\.loop-a\s*\{/g)).toHaveLength(1);
	expect(css.match(/\.loop-b\s*\{/g)).toHaveLength(1);
	expect(css.match(/\.style\s*\{/g)).toHaveLength(1);
	// The `(?:[^{}]*\{…\})*?` groups skip the sibling rules the minifier merges
	// into the same `@media` block.
	expect(css).toMatch(/@media screen\s*\{(?:[^{}]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})*?\s*\.self\s*\{/);
	expect(css).toMatch(
		/@media print\s*\{(?:[^{}]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})*?\s*@media \(min-width:\s*1px\)\s*\{(?:[^{}]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})*?\s*\.loop-b\s*\{/
	);
	expect(css.match(/\.deep-p\s*\{/g)).toHaveLength(1);
	expect(css.match(/\.deep-q\s*\{/g)).toHaveLength(1);
	expect(css.match(/\.deep-r\s*\{/g)).toHaveLength(1);
	expect(css).toMatch(
		/@media print\s*\{(?:[^{}]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})*?\s*@media screen\s*\{(?:[^{}]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})*?\s*@media \(min-width:\s*3px\)\s*\{(?:[^{}]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})*?\s*\.deep-r\s*\{/
	);
});
