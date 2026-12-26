import a from "./a";

it("should rebuild the changed module", () => {
	expect(a).toBe(`a${WATCH_STEP}`);
});
