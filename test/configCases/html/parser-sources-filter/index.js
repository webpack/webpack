import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("should apply sources[].filter to conditionally extract URLs", () => {
	expect(pageSource).toMatchSnapshot();
});
