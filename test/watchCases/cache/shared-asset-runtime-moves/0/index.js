it("should emit what a fresh build does when the asset moves to a shared chunk", () => {
	expect(STATS_JSON.errors).toEqual([]);
	// The runner compares every step with a fresh build.
	const names = STATS_JSON.children[1].assets.map(({ name }) => name);
	expect(names.some((name) => name.endsWith("image.png"))).toBe(true);
});
