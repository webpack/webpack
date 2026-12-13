import htmlSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const html = quoteAttributes(htmlSource);
import "./style.css";

it("should work", () => {
	const myUrl = new URL("./image.png", import.meta.url);

	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(myUrl).toMatchSnapshot();
	}
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(htmlSource).toMatchSnapshot();
	}

	const links = document.getElementsByTagName("link");
	const css = [];

	for (const link of links) {
		css.push(link.sheet.css);
	}

	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(css).toMatchSnapshot();
	}
});
