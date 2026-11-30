it("should keep a '!' in resource and loader paths when a loader re-requests the remaining request", () => {
	expect(require("theme")).toBe("?a!b theme");
});
