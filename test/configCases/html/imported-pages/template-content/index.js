import pageSource from "./page.html";
import quoteAttributes from "../../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("template-content: should rewrite asset URLs inside <template> content", () => {
	// No original URL survives, including inside nested templates
	expect(page).not.toContain("./image.png");
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}
});
