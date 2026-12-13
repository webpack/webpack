import loadedSource from "./loaded.html";
import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const loaded = quoteAttributes(loadedSource);
const page = quoteAttributes(pageSource);

it("should strip a UTF-8 BOM from the HTML source", () => {
	expect(page.charCodeAt(0)).not.toBe(0xfeff);
	expect(page).toMatch(/<!DOCTYPE html>/i);
	// Offsets are taken after the BOM, so the rewrite lands on the value itself
	expect(page).toMatch(/<img src="[0-9a-f]+\.svg" alt="after-bom">/);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}
});

it("should strip a BOM a loader puts in front of the HTML", () => {
	expect(loaded.charCodeAt(0)).not.toBe(0xfeff);
	expect(loaded).toMatch(/<img src="[0-9a-f]+\.svg" alt="loader-bom">/);
});
