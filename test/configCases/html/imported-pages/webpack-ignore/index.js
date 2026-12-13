import pageSource from "./page.html";
import quoteAttributes from "../../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("webpack-ignore: should support webpackIgnore magic comment in html modules", () => {
	expect(typeof page).toBe("string");
	// Resolved URLs are rewritten to a hashed asset filename without the
	// leading "./".
	expect(page).toMatch(/<img src="[a-f0-9]+\.png" alt="resolved">/);
	expect(page).toMatch(
		/<img src="[a-f0-9]+\.png" alt="resolved-explicit-false">/
	);
	expect(page).toMatch(/<img src="[a-f0-9]+\.png" alt="overridden">/);
	// Nested img inside an ignored parent must still be processed.
	expect(page).toMatch(
		/<img src="[a-f0-9]+\.png" alt="nested-not-ignored">/
	);
	// A magic comment inside a closed element must not leak to the next sibling.
	expect(page).toMatch(
		/<img src="[a-f0-9]+\.png" alt="after-nested-comment">/
	);
	// Ignored URLs remain unchanged in the output.
	expect(page).toContain('<img src="./ignored.png" alt="ignored">');
	expect(page).toContain(
		'<img src="./still-ignored.png" srcset="./still-ignored.png 2x" alt="ignored-with-srcset">'
	);
	expect(page).toContain(
		'<img src="./still-ignored2.png" alt="ignored-last-wins">'
	);
	// Non-boolean webpackIgnore should not ignore; original src is replaced.
	expect(page).toMatch(
		/<img src="[a-f0-9]+\.png" alt="warning-non-boolean">/
	);
	// A "bogus comment" (e.g. `<? … ?>`) must not be parsed as a magic
	// comment even if its body happens to contain `webpackIgnore`.
	expect(page).toMatch(
		/<img src="[a-f0-9]+\.png" alt="bogus-comment-not-magic">/
	);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}
});
