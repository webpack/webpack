it("runs a loader with a sourceTest on the main thread", () => {
	expect(require("./tested")).toBe("tested");
});
