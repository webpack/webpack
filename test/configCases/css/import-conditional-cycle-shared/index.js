const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

it("should keep the condition of an import that is a cycle only on another path", () => {
	const css = fs.readFileSync(path.join(__dirname, "c.css"), "utf-8");
	expect(css.match(/\.a\s*\{/g)).toHaveLength(1);
	// The `(?:[^{}]*\{…\})*?` groups skip the sibling rules the minifier merges
	// into the same `@media` block.
	expect(css).toMatch(/@media screen\s*\{(?:[^{}]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})*?\s*\.a\s*\{/);
});
