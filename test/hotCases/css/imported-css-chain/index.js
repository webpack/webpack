import "./index.css";

it("should work with HMR for chained @imports", (done) => {
	const links = window.document.getElementsByTagName("link");
	expect(links[0].sheet.css).toMatch(/border:\s*1px solid red\b/);
	expect(links[0].sheet.css).toMatch(/background:\s*red\b/);

	NEXT(
		require("../../update")(done, true, () => {
			const updatedLinks = window.document.getElementsByTagName("link");
			expect(updatedLinks[0].sheet.css).toMatch(/border:\s*1px solid blue\b/);
			expect(updatedLinks[0].sheet.css).toMatch(/background:\s*green\b/);
			done();
		})
	);
});
