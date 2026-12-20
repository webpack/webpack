it("lets a pitch answer before the thread reads the resource", () => {
	expect(require("./virtual.js!=!./pitch-loader!")).toBe("");
});
