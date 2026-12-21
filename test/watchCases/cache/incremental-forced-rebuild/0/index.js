import value from "./forced.js";

it("should import what the forced build generates", () => {
	expect(value).toBe(WATCH_STEP === "0" ? "a" : "b");
});
