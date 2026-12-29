it("should emit what a fresh build does when an entry gets a user", () => {
	expect(STATS_JSON.errors).toEqual([]);
	expect(STATS_JSON.children.length).toBeGreaterThan(1);
});
