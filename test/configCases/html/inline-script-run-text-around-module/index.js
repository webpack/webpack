import page from "./page.html";

it("should not join the text around a script dropped from a module run", () => {
	expect(page).not.toContain("<i>");
	expect(page).toMatch(/text<<script[^>]*><\/script>i>after/);
});
