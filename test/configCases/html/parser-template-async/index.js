// The sync case's page, so the html sweeps see one copy of it.
import pageSource from "../parser-template/page.html";
import quoteAttributes from "../_helpers/quoteAttributes.mjs";
const page = quoteAttributes(pageSource);

it("should parse the html an async template resolves to", () => {
	expect(page).toContain("<title>Hello async</title>");
	expect(page).not.toContain("{{title}}");
});

it("should extract URLs an async template injects as dependencies", () => {
	expect(page).not.toContain("{{image}}");
	expect(page).not.toContain('src="./image.png"');
	expect(page).toMatch(/<img src="[^"]+\.png" alt="image">/);
});
