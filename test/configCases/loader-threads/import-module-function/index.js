it("builds on the main thread when importModule returns a function", () => {
	expect(require("./target.txt")).toEqual({
		thread: false,
		name: "config",
		read: "read"
	});
});
