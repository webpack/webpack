const stylesheets = () =>
	[...window.document.getElementsByTagName("link")].filter(
		(link) => link.rel === "stylesheet" && link.href.includes("style.css")
	);

it("should hot-swap a stylesheet an HTML entry links, update after update", (done) => {
	// The page's own `<link>`, written relative to the page as the page has it,
	// with the query its url carries.
	const link = window.document.createElement("link");
	link.rel = "stylesheet";
	link.href = "style.css?v=1";
	window.document.head.appendChild(link);
	expect(link.sheet.css).toMatch(/color:\s*red\b/);
	NEXT(
		require("../../update")(done, true, () => {
			// The first script's runtime owns the stylesheet and swaps the page's link.
			const links = stylesheets();
			expect(links).toHaveLength(1);
			expect(links[0] === link).toBe(false);
			expect(links[0].sheet.css).toMatch(/color:\s*green\b/);
			NEXT(
				require("../../update")(done, true, () => {
					// The link it swapped in is found again by its own url.
					const next = stylesheets();
					expect(next).toHaveLength(1);
					expect(next[0] === links[0]).toBe(false);
					expect(next[0].sheet.css).toMatch(/color:\s*blue\b/);
					done();
				})
			);
		})
	);
});
