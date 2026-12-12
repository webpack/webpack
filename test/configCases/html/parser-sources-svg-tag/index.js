import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("should match user-configured sources against adjusted camelCase SVG tag names", () => {
	// `tag` given lowercase, AST carries `feImage`
	expect(page).toMatch(/<feImage href="image\.png"\s*\/>/);
	// `tag` given camelCase, must match too
	expect(page).toContain('<foreignObject data-src="image.png">');
	// Defaults are disabled (no "..."), so <img src> stays untouched
	expect(page).toContain('<img src="./image.png"');
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}
});
