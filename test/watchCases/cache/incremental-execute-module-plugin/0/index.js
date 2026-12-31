import value from "./value";

it("should build the graph again after a plugin ran a module", () => {
	expect(value).toBe(WATCH_STEP);
});
