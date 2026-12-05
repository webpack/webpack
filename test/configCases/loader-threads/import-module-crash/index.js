it("runs the loader on the main thread when its threads exit during importModule", () => {
	expect(require("./value")).toBe("main thread");
});
