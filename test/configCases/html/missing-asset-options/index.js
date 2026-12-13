import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("should report a module-not-found error and render a data: placeholder", () => {
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}
});
