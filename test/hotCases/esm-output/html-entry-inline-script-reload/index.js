it("should reload the page when only an inline script of an HTML entry page changes", (done) => {
	expect(window.location.__reloadCount__ || 0).toBe(0);
	NEXT(
		require("../../update")(done, true, () => {
			// The page's next version asks for it, whatever the client does.
			expect(window.location.__reloadCount__).toBe(1);
			done();
		})
	);
});
