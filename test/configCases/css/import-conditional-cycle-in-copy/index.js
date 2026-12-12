const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

it("should end an import cycle inside a conditional copy", () => {
	const x = fs.readFileSync(path.join(__dirname, "x.css"), "utf-8");
	expect(x.match(/\.a\s*\{/g)).toHaveLength(1);
	expect(x.match(/\.b\s*\{/g)).toHaveLength(1);
	// The `(?:[^{}]*\{…\})*?` groups skip the sibling rules the minifier merges
	// into the same `@media` block.
	expect(x).toMatch(/@media screen\s*\{(?:[^{}]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})*?\s*\.a\s*\{/);
	expect(x).not.toMatch(/@media print/);
	const a = fs.readFileSync(path.join(__dirname, "a.css"), "utf-8");
	expect(a.match(/\.a\s*\{/g)).toHaveLength(1);
	expect(a.match(/\.b\s*\{/g)).toHaveLength(1);
	expect(a).not.toMatch(/@media/);
});
