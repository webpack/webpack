import value from "./a";

it("should bundle the module the externals function looked at (step 0)", () => {
	expect(value).toBe("a");
	expect(WATCH_STEP).toBe("0");
});
