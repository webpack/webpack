import pageSource from "./page.html";
import quoteAttributes from "../../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("legacy-background: should resolve the deprecated `background` attribute on body/table/td/th", () => {
	expect(page).not.toContain("./bg.png");
	expect(page).toMatch(/<body background="[0-9a-f]+\.png">/);
	expect(page).toMatch(/<table background="[0-9a-f]+\.png">/);
	expect(page).toMatch(/<th background="[0-9a-f]+\.png">/);
	expect(page).toMatch(/<td background="[0-9a-f]+\.png">/);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}
});
