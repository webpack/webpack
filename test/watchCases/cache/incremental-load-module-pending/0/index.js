import generated from "./gen";
import value from "./value";

it("should load the source of a changed module while imports resolve again", () => {
	const expected = { 0: "old", 1: "new", 2: "newer" }[WATCH_STEP];
	expect(value).toBe(expected);
	expect(generated).toBe(WATCH_STEP === "0" ? "script" : expected);
});
