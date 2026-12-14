const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

/**
 * @param {EXPECTED_ANY=} x the namespace of x.css
 * @returns {string} the css of x.css
 */
const getCss = (x) => {
	switch (CASE.exportType) {
		case "link":
			return fs.readFileSync(
				path.join(__dirname, `bundle${__STATS_I__}-x.css`),
				"utf-8"
			);
		case "style":
			return [...document.getElementsByTagName("style")]
				.filter((style) =>
					style.getAttribute("data-webpack").startsWith(`${CASE.exportType}:`)
				)
				.map((style) => style.textContent)
				.join("\n");
		case "text":
			return x.default;
		default:
			return x.default._cssText;
	}
};

/**
 * @param {EXPECTED_ANY=} x the namespace of x.css
 */
export default (x) => {
	it(`should end import cycles through copies of their own (${CASE.exportType})`, () => {
		const css = getCss(x);
		expect(css.match(/\.a\s*\{/g)).toHaveLength(1);
		expect(css.match(/\.b\s*\{/g)).toHaveLength(1);
		expect(css.match(/\.d\s*\{/g)).toHaveLength(1);
		// The `(?:[^{}]*\{…\})*?` groups skip the sibling rules the minifier merges
		// into the same `@media` block.
		expect(css).toMatch(/@media screen\s*\{(?:[^{}]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})*?\s*\.a\s*\{/);
		expect(css).toMatch(/@media screen\s*\{(?:[^{}]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})*?\s*@media print\s*\{(?:[^{}]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})*?\s*\.b\s*\{/);
		expect(css).toMatch(/@media screen\s*\{(?:[^{}]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})*?\s*@media print\s*\{(?:[^{}]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})*?\s*\.d\s*\{/);
		expect(css).not.toMatch(/min-width/);
	});
};
