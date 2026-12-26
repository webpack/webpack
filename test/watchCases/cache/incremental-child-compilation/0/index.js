import shared from "./shared";

it("should rebuild the module a child compilation reads too", () => {
	expect(shared).toBe(`shared${WATCH_STEP === "3" ? "2" : WATCH_STEP}`);
});
