import value from "./value";

it("should write a step only once the watcher is ready for it", () => {
	expect(value).toBe(Number(WATCH_STEP));
	expect(WRITTEN_BEFORE_READY).toBe(false);
});

it("should build a step only once its change cannot be reported again", () => {
	expect(BUILT_TOO_EARLY).toBe(false);
});
