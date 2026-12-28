it("should install the full hash for a worker entry's chunk loaded on demand", async () => {
	const { value } = await import(/* webpackChunkName: "lazy" */ "./lazy");
	expect(value).toBe("shared");
	expect(__STATS__.assets.map((asset) => asset.name)).toContain(
		`${__STATS__.hash}.shared.js`
	);
});
