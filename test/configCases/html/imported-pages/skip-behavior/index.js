import pageSource from "./page.html";
import quoteAttributes from "../../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("skip-behavior: should silently skip whitespace-only source attribute values", () => {
	expect(pageSource).toMatchSnapshot();
});
