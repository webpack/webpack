import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("should ignore input tags when fragment context is select", () => {
	expect(pageSource).toMatchSnapshot();
});
