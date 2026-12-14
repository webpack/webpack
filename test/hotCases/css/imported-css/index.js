import "./index.css"

it("should work", done => {
	const links = window.document.getElementsByTagName("link");
	expect(links[0].sheet.css).toMatch(/color:\s*green\b/);

	NEXT(
		require("../../update")(done, true, () => {
			const links = window.document.getElementsByTagName("link");
			expect(links[0].sheet.css).toMatch(/color:\s*blue\b/);

			NEXT(
				require("../../update")(done, true, () => {
					const links = window.document.getElementsByTagName("link");
					expect(links[0].sheet.css).toMatch(/color:\s*(?:yellow|#ff0)\b/);
					done();
				})
			);
		})
	);
});
