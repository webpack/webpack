import value from "./c";

it("should read the current dependency", () => {
	expect(value).toBe(WATCH_STEP === "3" ? "updated" : "c");
});
