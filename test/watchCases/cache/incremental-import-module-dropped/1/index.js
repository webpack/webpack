it("should drop what only the loader of a dropped module imported", () => {
	expect(STATS_JSON.assets.some(({ name }) => name === "run.txt")).toBe(false);
});
