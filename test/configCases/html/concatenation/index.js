import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("should concatenate HTML module", () => {
	expect(Object.keys(__webpack_modules__).length).toBe(1);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}
});
