import pageSource from "./page.html";
import quoteAttributes from "../../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("broken-html-syntax: should compile and export html as string", () => {
	expect(pageSource).toMatchSnapshot();
});
