import value from "./changed";

it("should keep the ids of shared chunks in a rebuild", async () => {
	expect(value).toBe(Number(WATCH_STEP));
	const { default: consumed } = await import("consumed");
	expect(consumed).toBe("fallback");
	expect(STATS_JSON.chunks.length).toBeGreaterThan(2);
});
