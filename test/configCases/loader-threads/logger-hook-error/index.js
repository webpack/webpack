it("fails the module whose replayed log a hook throws on", () => {
	expect(() => require("./target.txt")).toThrow(/log hook refused the entry/);
});
