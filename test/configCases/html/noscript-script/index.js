import page from "./page.html";

it("should leave a script inside noscript as written", () => {
	expect(page).toContain('<noscript><script src="./head.js"></script></noscript>');
	expect(page).toContain('<script src="./body.js"></script>');
	expect(page).toContain('<script type="module" src="./module.js"></script>');
	expect(page).toContain("<script>window.INLINE_MARK = 1;</script>");
	// What a browser with scripting off shows is still bundled.
	expect(page).not.toContain("./icon.png");
	expect(page).not.toContain("./main.js");
});
