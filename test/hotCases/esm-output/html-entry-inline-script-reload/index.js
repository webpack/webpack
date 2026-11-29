it("should abort the update, so the client reloads, when only an inline script of an HTML entry page changes", (done) => {
	NEXT(
		require("../../update")(
			(err) => {
				try {
					// `hot/dev-server.js` reloads the page on this abort, as Vite does.
					expect(err.message).toMatch(
						/Aborted because of self decline: \.\/page\.html/
					);
					done();
				} catch (error) {
					done(error);
				}
			},
			true,
			() => done(new Error("The page edit applied, so nothing would reload"))
		)
	);
});
