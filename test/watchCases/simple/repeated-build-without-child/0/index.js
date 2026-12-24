it("should accept a build that repeats a step without its child compilation", () => {
	expect(require("./child-loader!./value")).toBe(Number(WATCH_STEP));
});
