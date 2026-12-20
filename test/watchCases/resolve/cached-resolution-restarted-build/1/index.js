import value from "./pkg";

it("should use the package entry changed while the build ran", () => {
	expect(value).toBe("b");
});
