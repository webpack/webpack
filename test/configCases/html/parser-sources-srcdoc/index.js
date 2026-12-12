import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("applies the `srcdoc` source type to iframe[srcdoc] and a custom tag/attribute", () => {
	expect(typeof page).toBe("string");
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}

	expect(page).not.toContain("./pixel.png");

	// Built-in `<iframe srcdoc>` (kept via "..." in the sources option).
	expect(page).toMatch(
		/<iframe srcdoc="<img src=(?:&quot;)?handled-pixel\.png(?:&quot;)?>">/
	);

	// A custom `div[data-html]` re-using the same `srcdoc` logic via `sources`.
	expect(page).toMatch(
		/<div data-html=(?:"<img src=&quot;handled-pixel\.png&quot;>"|'<img src="handled-pixel\.png">')><\/div>/
	);
});
