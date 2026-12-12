import pageSource from "./page.html";
import quoteAttributes from "../../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("style-tag-body: should hand the CSS pipeline the whole <style> body, across an HTML comment", () => {
	expect(page).toContain(".first");
	expect(page).toContain(".second");
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}
});

it("style-tag-body: should leave an empty or whitespace-only <style> out of the CSS pipeline", () => {
	expect(page).toContain("<style></style>");
	expect(page).toContain("<style>   </style>");
	// Only the first sheet is a module, so only it gets a source header.
	expect((page.match(/css data:text\/css;base64,/g) || []).length).toBe(1);
});
