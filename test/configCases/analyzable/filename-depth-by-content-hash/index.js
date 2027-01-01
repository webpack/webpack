it("should reach the chunk from the directory the entry is emitted in", async () => {
	const { value } = await import(/* webpackChunkName: "lazy" */ "./lazy");
	expect(value).toBe("lazy");
});
