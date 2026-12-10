import pageSource from "./page.html";
import quoteAttributes from "../../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("svg-presentation-url: should resolve url() references in SVG presentation attributes", () => {
	expect(page).not.toContain("./paint.svg");
	// Unquoted and quoted url() in fill/stroke/filter/mask are rewritten
	expect(page).toMatch(/fill="url\([0-9a-f]+\.svg#grad\)"/);
	expect(page).toMatch(/stroke="url\('[0-9a-f]+\.svg#grad'\)"/);
	expect(page).toMatch(/filter="url\([0-9a-f]+\.svg#blur\)"/);
	expect(page).toMatch(/mask="url\([0-9a-f]+\.svg#m\)"/);
	// Internal FuncIRI references stay untouched
	expect(page).toContain('clip-path="url(#clip)"');
	// Values with no url(), no value or an empty url() are left alone
	expect(page).toMatch(/<rect fill="red" stroke mask="url\(\)"\s*\/>/);
	// The url() is read decoded, so an entity in it reaches the request
	expect(page).toMatch(/marker="url\([0-9a-f]+\.svg\?a&b#z\)"/);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}
});
