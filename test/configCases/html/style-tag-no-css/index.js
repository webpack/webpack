import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("should leave inline <style> bodies untouched without the CSS experiment", () => {
	expect(typeof page).toBe("string");
	// Without `experiments.css`, the CSS pipeline isn't installed; the
	// inline style body must round-trip verbatim and the walker must still
	// have skipped past `</style>` so the rawtext isn't reparsed as HTML.
	expect(page).toMatch(/<style>\s*body\s*\{\s*color:\s*red;?\s*\}\s*<\/style>/);
	// The HTML minifier still minifies the body as CSS
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(page).toContain("body { color: red; }");
	}
	expect(page).not.toContain("data:text/css");
});
