import value from "./value";

it("should build the parent while its child compilation fails", () => {
	expect(value).toBe(`value${WATCH_STEP}`);
});
