it("reads a resource through a custom readResource tap", () => {
	expect(require("./hooked")).toBe("hooked");
});

it("runs a loader with a sourceTest", () => {
	expect(require("./tested")).toBe("tested");
});
