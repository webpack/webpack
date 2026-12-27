it("should error when a pattern assigns the public path", () => {
	expect(() => require("./bad")).toThrow(/must not be assigned from a pattern/);
});

it("should error when a shorthand property assigns the public path", () => {
	expect(() => require("./shorthand")).toThrow(
		/must not be assigned from a pattern/
	);
});

it("should error when a pattern in a for-of head assigns the public path", () => {
	expect(() => require("./forof")).toThrow(/must not be assigned from a pattern/);
});
