import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("should strip an unquoted or single-quoted type=module attr when output.module is false", () => {
	expect(page).not.toContain("type=module");
	expect(page).not.toContain('type="module"');
	expect(page).not.toContain("type='module'");
	expect(page).toMatch(/<script charset="utf-8" defer src="[^"]+\.js"><\/script>/);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}
});
