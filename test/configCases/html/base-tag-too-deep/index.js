import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes.mjs";
const page = quoteAttributes(pageSource);

it("should leave a relative <base href> too deep to follow to the browser", () => {
	// Followed, the base would prefix 1000 `../`s to every emitted URL.
	expect(page.length).toBeLessThan(4000);
	expect(page).not.toContain("../");
	// As under an absolute base, a relative URL is left as written...
	expect(page).toContain('<img src="pic.png" alt="under the base">');
	// ...and a root-relative one is still bundled.
	expect(page).not.toContain('src="/abs.png"');
	expect(page).toMatch(/<img src="[^"]+\.png" alt="root-relative">/);
});
