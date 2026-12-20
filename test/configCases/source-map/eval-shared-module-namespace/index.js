const value = require("./shared");

it("should execute a module shared by several entrypoints", () => {
	expect(value).toBe(42);
});
