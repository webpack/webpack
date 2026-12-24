import value from "./value";

it("should write a step only once the watcher is ready for it", () => {
	expect(value).toBe(Number(WATCH_STEP));
	expect(WRITTEN_BEFORE_READY).toBe(false);
});
