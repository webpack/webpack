import value from "./value";

it("builds while an import nothing waits for outlives the build", () => {
	expect(value).toBe(1);
});
