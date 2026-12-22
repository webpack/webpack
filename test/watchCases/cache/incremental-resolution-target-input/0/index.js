import value from "virtual-target";

it("should resolve again a request that read its changed target", () => {
	expect(value).toBe(WATCH_STEP === "0" ? "x" : "y");
});
