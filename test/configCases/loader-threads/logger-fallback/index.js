it("keeps one copy of the logs of a loader that falls back to the main thread", () => {
	expect(require("./target.txt")).toEqual({ thread: false });
});
