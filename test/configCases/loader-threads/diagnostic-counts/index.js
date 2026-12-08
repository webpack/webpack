it("builds on the main thread a module whose loader counts its warnings and errors", () => {
	expect(require("./target.txt")).toEqual({
		warnings: 1,
		errors: 1,
		thread: false
	});
});
