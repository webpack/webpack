it("should rebuild with the changed dependency", () => {
	expect(require("./changed")).toBe(WATCH_STEP);
	expect(require("./stable")).toBe("stable");
});
