import value from "./value";

it("should reuse the graph after an error a plugin reported late", () => {
	expect(value).toBe(WATCH_STEP);
});
