import page from "./page.html";

it("should render what the template read", () => {
	expect(page).toContain("<title>one</title>");
	expect(page).toMatch(/<p id="?extra"?>none<\/p>/);
	expect(page).toMatch(/<p id="?partials"?>a\.txt<\/p>/);
});
