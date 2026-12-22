import value from "./b.js";

it("should build the modules a plugin adds again", () => {
	expect(value).toBe("c");
});
