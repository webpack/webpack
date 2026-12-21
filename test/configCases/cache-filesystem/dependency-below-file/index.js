import value from "./loader!./module";

it("should cache a module depending on paths below a file", () => {
	expect(value).toBe(42);
});
