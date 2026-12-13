import pageSource from "./page.html";
import quoteAttributes from "../../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("null-char-parse: should compile HTML containing null characters", () => {
	expect(pageSource).toMatchSnapshot();
});
