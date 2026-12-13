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
	it(`should decide the import cycle in a shared copy per path (${CASE.uniqueName})`, () => {
		if (CASE.exportType === "style") {
			const css = getStyles();
			if (CASE.first === "a") {
				// `b` runs inside `a` first, where its import of `a` is a cycle
				expect(css.match(/\.a\s*\{/g)).toHaveLength(1);
				expect(css).not.toMatch(/@media print/);
			} else {
				expect(css.match(/\.a\s*\{/g)).toHaveLength(2);
				// The `(?:[^{}]*\{…\})*?` groups skip the sibling rules the minifier merges
				// into the same `@media` block.
				expect(css).toMatch(/@media print\s*\{(?:[^{}]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})*?\s*\.a\s*\{/);
			}
			expect(css.match(/\.b\s*\{/g)).toHaveLength(1);
			expect(css).toMatch(/@media screen\s*\{(?:[^{}]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})*?\s*\.b\s*\{/);
			return;
		}
		const aCss = CASE.exportType === "link" ? readCss("a") : getText(a);
		const cCss = CASE.exportType === "link" ? readCss("c") : getText(c);
		expect(aCss.match(/\.a\s*\{/g)).toHaveLength(1);
		expect(aCss).not.toMatch(/@media [^{]*\{\s*\.a\s*\{/);
		expect(aCss).not.toMatch(/print/);
		expect(aCss.match(/\.b\s*\{/g)).toHaveLength(1);
		expect(aCss).toMatch(/@media screen\s*\{(?:[^{}]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})*?\s*\.b\s*\{/);
		expect(cCss.match(/\.a\s*\{/g)).toHaveLength(1);
		expect(cCss).toMatch(/@media screen\s*\{(?:[^{}]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})*?\s*@media print\s*\{(?:[^{}]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})*?\s*\.a\s*\{/);
		expect(cCss.match(/\.b\s*\{/g)).toHaveLength(1);
		expect(cCss).toMatch(/@media screen\s*\{(?:[^{}]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})*?\s*\.b\s*\{/);
	});
};
