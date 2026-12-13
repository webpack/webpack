import htmlSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const html = quoteAttributes(htmlSource);
import "./style.css";

it("should work", () => {
	const myUrl = new URL("./image.png", import.meta.url);

	expect(myUrl).toMatchSnapshot();
	expect(htmlSource).toMatchSnapshot();

	const links = document.getElementsByTagName("link");
	const css = [];

	for (const link of links) {
		css.push(link.sheet.css);
	}

	expect(css).toMatchSnapshot();
});
