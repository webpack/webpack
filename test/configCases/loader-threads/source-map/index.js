const value = require("./value");
it("extracts an inline source map through the main readResource hook", () => {
	expect(value).toBe(1);
});

it("warns at module level when a thread cannot parse a source map", () => {
	expect(require("./invalid")).toBe("invalid");
});
