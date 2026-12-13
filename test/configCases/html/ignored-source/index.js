import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("should replace an alias-false src with the ignored data URL", () => {
	expect(pageSource).toMatchSnapshot();
});
