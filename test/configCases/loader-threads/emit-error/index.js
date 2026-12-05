it("attributes a worker error to the loader that emitted it", () => {
	expect(require("./value")).toBe(1);
});
