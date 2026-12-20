import value from "./pkg";

// a later build reports what the restarted build did
it("should still use the package entry", () => {
	expect(value).toBe("a");
});
