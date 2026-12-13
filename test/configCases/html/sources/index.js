import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("should handle source", () => {
	expect(pageSource).toMatchSnapshot();
});
