const stylesheets = () =>
	[...window.document.getElementsByTagName("link")].filter(
		(link) => link.rel === "stylesheet" && link.href.includes("style.css")
	);

it("should hot-swap a stylesheet an HTML entry links", (done) => {
	// The page's own `<link>`, written relative to the page as the page has it.
	const link = window.document.createElement("link");
	link.rel = "stylesheet";
	link.href = "style.css";
	window.document.head.appendChild(link);
	expect(link.sheet.css).toContain("color: red;");
	NEXT(
		require("../../update")(done, true, () => {
			// The first script's runtime owns the stylesheet and swaps the page's link.
			const links = stylesheets();
			expect(links).toHaveLength(1);
			expect(links[0] === link).toBe(false);
			expect(links[0].sheet.css).toContain("color: green;");
			done();
		})
	);
});
