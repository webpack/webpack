import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);
import "./style.css";
import "./alt-style.css";

it("should handle link tag", () => {
	expect(pageSource).toMatchSnapshot();

	// webpackIgnore leaves the stylesheet link untouched.
	expect(page).toContain('<link rel="stylesheet" href="./ignored.css">');

	const links = document.getElementsByTagName("link");
	const css = [];

	for (const link of links) {
		css.push(link.sheet.css);
	}

	expect(css).toMatchSnapshot();
});
