const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

/**
 * @param {string} name entry name
 * @returns {string} the css file of that entry
 */
const readCss = (name) =>
	fs.readFileSync(path.join(__dirname, `bundle${__STATS_I__}-${name}.css`), "utf-8");

/**
 * @param {EXPECTED_ANY} module the imported stylesheet
 * @returns {string} its text
 */
const getText = (module) =>
	CASE.exportType === "text" ? module.default : module.default._cssText;

/**
 * @returns {string} the styles this bundle injected, in order
 */
const getStyles = () =>
	[...document.getElementsByTagName("style")]
		.filter((style) =>
			style.getAttribute("data-webpack").startsWith(`${CASE.uniqueName}:`)
		)
		.map((style) => style.textContent)
		.join("\n");

/**
 * @param {EXPECTED_ANY=} a the namespace of a.css
 * @param {EXPECTED_ANY=} c the namespace of c.css
 */
export default (a, c) => {
	it(`should decide the import cycle per path (${CASE.uniqueName})`, () => {
		if (CASE.exportType === "style") {
			const css = getStyles();
			if (CASE.first === "a") {
				// `b` runs inside `a` first, where its import of `a` is a cycle
				expect(css.match(/\.a\s*\{/g)).toHaveLength(1);
				expect(css).not.toMatch(/@media/);
			} else {
				expect(css.match(/\.a\s*\{/g)).toHaveLength(2);
				// The `(?:[^{}]*\{…\})*?` groups skip the sibling rules the minifier merges
				// into the same `@media` block.
				expect(css).toMatch(/@media screen\s*\{(?:[^{}]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})*?\s*\.a\s*\{/);
			}
			expect(css.match(/\.b\s*\{/g)).toHaveLength(1);
			return;
		}
		const aCss = CASE.exportType === "link" ? readCss("a") : getText(a);
		const cCss = CASE.exportType === "link" ? readCss("c") : getText(c);
		expect(aCss.match(/\.a\s*\{/g)).toHaveLength(1);
		expect(aCss.match(/\.b\s*\{/g)).toHaveLength(1);
		expect(aCss).not.toMatch(/@media/);
		expect(cCss.match(/\.a\s*\{/g)).toHaveLength(1);
		expect(cCss.match(/\.b\s*\{/g)).toHaveLength(1);
		expect(cCss).toMatch(/@media screen\s*\{(?:[^{}]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})*?\s*\.a\s*\{/);
		expect(cCss).not.toMatch(/@media screen\s*\{\s*\.b\s*\{/);
	});
};
