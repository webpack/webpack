import pageSource from "./page.html";
import quoteAttributes from "../../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("edge-cases: should skip non-resolvable URLs and match tags case-insensitively", () => {
	expect(pageSource).toMatchSnapshot();
});
