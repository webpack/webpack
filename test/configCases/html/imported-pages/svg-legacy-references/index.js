import pageSource from "./page.html";
import quoteAttributes from "../../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("svg-legacy-references: should resolve references in legacy SVG elements (font-face-uri, cursor, altGlyph, tref, glyphRef)", () => {
	expect(page).not.toContain("./font.ttf");
	expect(page).not.toContain("./cur.png");
	expect(page).not.toContain("./ref.svg");
	// External font/cursor files are emitted as assets.
	expect(page).toMatch(/<font-face-uri xlink:href="[0-9a-f]+\.ttf"\s*\/>/);
	expect(page).toMatch(/<cursor xlink:href="[0-9a-f]+\.png"\s*\/>/);
	// External `file.svg#id` element references are rewritten, keeping the fragment.
	expect(page).toMatch(/<altGlyph xlink:href="[0-9a-f]+\.svg#g">/);
	expect(page).toMatch(/<tref xlink:href="[0-9a-f]+\.svg#t"\s*\/>/);
	expect(page).toMatch(/<glyphRef xlink:href="[0-9a-f]+\.svg#gr"\s*\/>/);
	// A fragment-only reference stays untouched.
	expect(page).toMatch(/<use xlink:href="#local"\s*\/>/);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}
});
