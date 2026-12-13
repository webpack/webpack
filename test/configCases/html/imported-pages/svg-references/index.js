import pageSource from "./page.html";
import quoteAttributes from "../../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("svg-references: should resolve external textPath and mpath references", () => {
	expect(page).not.toContain("./refs.svg");
	expect(page).toMatch(/<textPath href="[0-9a-f]+\.svg#curve">/);
	expect(page).toMatch(/<mpath href="[0-9a-f]+\.svg#curve"\s*\/>/);
	// Fragment-only references stay untouched
	expect(page).toContain('xlink:href="#local-path"');
	expect(page).toContain('xlink:href="#local-motion"');
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}
});
