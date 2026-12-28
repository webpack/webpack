const target = require("./target");
const value = require("./unrelated");

it("should keep each factory's target", () => {
	expect(target).toBe("target");
	expect(value).toBe(Number(WATCH_STEP));
});
