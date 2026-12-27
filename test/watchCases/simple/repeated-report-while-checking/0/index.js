const value = require("./value");

it("should check a step before building a report that repeats", () => {
	expect(value).toBe(WATCH_STEP);
	// the repeated report names the directory alone
	expect(VALUE_REPORTED).toBe(WATCH_STEP === "1");
});
