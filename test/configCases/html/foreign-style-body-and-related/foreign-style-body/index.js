import pageSource from "./page.html";
import quoteAttributes from "../../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("foreign-style-body: should read a foreign style body as character data", () => {
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}

	// An HTML-namespace `<style>` body is raw text, so `&amp;` is the five
	// characters the author wrote and the declaration keeps them.
	// The minifier may write `::after` the CSS 2 way, `:after`
	expect(page).toMatch(/\.htmlns::?after\{content:"&amp;"\}/);

	// `<svg><style>` holds character data, so `&#x2e;` names the `.` that
	// starts the selector. Kept as its source the rule reads `&#x2e;foreign`,
	// which selects nothing.
	expect(page).toContain(".foreign");
	expect(page).not.toContain("&#x2e;foreign");

	// Character data is decoded on the way in, so it has to be escaped on the
	// way out — otherwise re-reading the document turns `&amp;` into `&`, and
	// one more round trip would take `&amp;lt;` to `<`.
	// A minified page may write a bare `&` that no reference can follow
	expect(page).toMatch(
		process.env.WEBPACK_TEST_MINIMIZE
			? /\.esc::?after\{content:"&(amp;)?"\}/
			: /\.esc::after\{content:"&amp;"\}/
	);
});
