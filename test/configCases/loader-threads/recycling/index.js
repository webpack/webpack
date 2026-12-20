const value = require("./value");

it("runs a threaded loader after another module wears the idle worker", () => {
	expect(value).toBe(42);
});
