const value = require("./value");

it("builds a module with no loaders on the main thread", () => {
	expect(value).toBe(1);
});
