import value from "./c";

it("should read this step's value", () => {
	expect(value).toBe(`a-${WATCH_STEP}`);
});
