import pageSource from "./page.html";
import quoteAttributes from "../../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("svg-namespace: should rewrite svg-namespace fill/stroke urls but skip html elements", () => {
	// HTML-namespace div: fill/stroke must NOT be rewritten
	expect(page).toContain('fill="url(./icon.svg)"');
	expect(page).toContain('stroke="url(./icon.svg)"');
	// SVG-namespace circle: fill IS rewritten to hashed asset
	expect(page).not.toContain('fill="url(./icon.svg)" cx');
	expect(page).toMatch(/fill="url\([a-f0-9]+\.svg\)"/);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}
});
