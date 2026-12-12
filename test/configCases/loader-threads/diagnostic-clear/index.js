it("builds on the main thread a module whose loader clears what it emitted", () => {
	expect(require("./target.txt")).toEqual({ thread: false });
});
