it("keeps only the main-thread retry's warnings after a fallback", () => {
	expect(require("./target.txt")).toEqual({ thread: false });
});
