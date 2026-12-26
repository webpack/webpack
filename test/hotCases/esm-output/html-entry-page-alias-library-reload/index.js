it("should export the markup under the library name only", () => {
	expect(window.__outputFiles__()).not.toContain("page.mjs");
	expect(window.__readOutput__("lib.mjs")).toContain("<title>version 1</title>");
});

it("should reload a page that also has a library name when it changes", (done) => {
	expect(window.location.__reloadCount__ || 0).toBe(0);
	NEXT(
		require("../../update")(done, true, () => {
			// The page's next version asks for it, whatever the client does.
			expect(window.location.__reloadCount__).toBe(1);
			done();
		})
	);
});
