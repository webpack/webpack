import pageSource from "./page.html";
import quoteAttributes from "../../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("entity-decode: decodes HTML entities in an extracted attribute URL", () => {
	expect(pageSource).toMatchSnapshot();
});
