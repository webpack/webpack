const calls = require("./calls");
require("./script");

it("should keep code of a module that isn't parsed", () => {
	// parsing drops the unused pure call
	expect(calls.length).toBe({ 0: 0, 1: 1 }[WATCH_STEP]);
});
