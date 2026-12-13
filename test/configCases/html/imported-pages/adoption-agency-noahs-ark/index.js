import pageSource from "./page.html";
import quoteAttributes from "../../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("adoption-agency-noahs-ark: should handle the noahs ark condition in the adoption agency algorithm", () => {
	expect(pageSource).toMatchSnapshot();
});
