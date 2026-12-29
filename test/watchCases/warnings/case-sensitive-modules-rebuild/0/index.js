import value from "./imports";

it("should warn about modules differing in case on each rebuild that has them", () => {
	expect(value).toBe(
		WATCH_STEP === "4" ? 3 : WATCH_STEP === "1" || WATCH_STEP === "2" ? 2 : 1
	);
});
