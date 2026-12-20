import page from "./page.html";

it("should build the page", () => {
	expect(page).toContain("<title>page</title>");
});
