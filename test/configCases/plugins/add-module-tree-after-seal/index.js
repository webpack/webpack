it("builds the entry it was given", () => {
	expect(require("./late")).toBe("late");
	expect(require("./first")).toBe("first");
	expect(require("./second")).toBe("second");
});
