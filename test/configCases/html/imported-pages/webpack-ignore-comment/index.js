import pageSource from "./page.html";
import quoteAttributes from "../../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("webpack-ignore-comment: should handle webpackIgnore comments on img src attributes", () => {
	// webpackIgnore: true → src left as-is
	expect(page).toContain('<img src="./image.png" alt="a">');
	// non-boolean and malformed comment → warning emitted, src still rewritten
	expect(page).toMatch(/<img src="[a-f0-9]+\.png" alt="b">/);
	expect(page).toMatch(/<img src="[a-f0-9]+\.png" alt="c">/);
	expect(page).toMatch(/<img src="[a-f0-9]+\.png" alt="d">/);
	// a magic comment without `webpackIgnore` neither ignores nor warns
	expect(page).toMatch(/<img src="[a-f0-9]+\.png" alt="e">/);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}
});
