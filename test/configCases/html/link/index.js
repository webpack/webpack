import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);
import "./style.css";
import "./alt-style.css";

it("should handle link tag", () => {
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}

	// webpackIgnore leaves the stylesheet link untouched.
	expect(page).toContain('<link rel="stylesheet" href="./ignored.css">');

	const links = document.getElementsByTagName("link");
	const css = [];

	for (const link of links) {
		css.push(link.sheet.css);
	}

	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(css).toMatchSnapshot();
	}
});
