import pageSource from "./page.html";
import quoteAttributes from "../../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("svg-paint-server-references: should resolve external SVG paint-server and color-profile references", () => {
	expect(page).not.toContain("./defs.svg");
	expect(page).not.toContain("./sRGB.icc");
	// linearGradient / radialGradient / pattern / filter href + xlink:href
	expect(page).toMatch(/<linearGradient id="g1" href="[0-9a-f]+\.svg#base"\s*\/>/);
	expect(page).toMatch(
		/<radialGradient id="g2" xlink:href="[0-9a-f]+\.svg#base"\s*\/>/
	);
	expect(page).toMatch(/<pattern id="p1" href="[0-9a-f]+\.svg#tile"\s*\/>/);
	expect(page).toMatch(/<filter id="f1" xlink:href="[0-9a-f]+\.svg#blur"\s*\/>/);
	// color-profile points at an external ICC profile file
	expect(page).toMatch(/<color-profile name="sRGB" xlink:href="[0-9a-f]+\.icc"\s*\/>/);
	// Fragment-only references stay untouched
	expect(page).toMatch(/<linearGradient id="g3" href="#g1"\s*\/>/);
	expect(page).toContain('fill="url(#g1)"');
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}
});
