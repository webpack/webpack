import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes.mjs";
const page = quoteAttributes(pageSource);

it("should leave a nomodule script as written with module output", () => {
	expect(page).toMatch(/<script nomodule>window\.MARK_B\s*=\s*2;?<\/script>/);
	expect(page).toMatch(/<script nomodule src="[^"]+\.js"><\/script>/);
	expect(page).not.toContain('type="module" nomodule');
	// It stays where it was written, between the two module scripts.
	const inline = page.indexOf("<script nomodule>window.MARK_B");
	expect(page.indexOf('type="module"')).toBeLessThan(inline);
	expect(page.lastIndexOf('type="module"')).toBeGreaterThan(inline);
});
