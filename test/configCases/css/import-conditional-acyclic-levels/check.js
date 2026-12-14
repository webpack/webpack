const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

/**
 * @param {EXPECTED_ANY=} root the namespace of root.css
 * @returns {string} the css of root.css
 */
const getCss = (root) => {
	switch (CASE.exportType) {
		case "link":
			return fs.readFileSync(
				path.join(__dirname, `bundle${__STATS_I__}-root.css`),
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
			return root.default;
		default:
			return root.default._cssText;
	}
};

/**
 * @param {EXPECTED_ANY=} root the namespace of root.css
 */
export default (root) => {
	it(`should build a wide acyclic chain of conditional imports once per sheet (${CASE.exportType})`, () => {
		const css = getCss(root);
		expect(css.match(/\.root\s*\{/g)).toHaveLength(1);
		// The minifier merges rules with one body into a selector list.
		expect(css.match(/\.l1-a\s*[,{]/g)).toHaveLength(1);
		expect(css).toMatch(/\.l10-a\s*[,{]/);
		expect(css).toMatch(/\.l10-b\s*\{/);
		expect(css).toMatch(/(@media screen\s*\{\s*){10}(?:\.l10-a,)?\.l10-b\s*\{/);
	});
};
