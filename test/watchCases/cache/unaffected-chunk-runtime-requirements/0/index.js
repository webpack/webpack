it("should give a chunk the runtime requirements of the cached modules it gains", async () => {
	const [x, y] = await Promise.all([
		import(/* webpackChunkName: "x" */ "./plain"),
		import(/* webpackChunkName: "y" */ "./public-path")
	]);
	expect(x.default).toBe(1);
	expect(y.default).toBe("string");
});
