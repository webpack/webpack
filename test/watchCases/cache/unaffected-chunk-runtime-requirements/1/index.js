it("should give a chunk the runtime requirements of the cached modules it gains", async () => {
	const [x, y] = await Promise.all([
		import(/* webpackChunkName: "x" */ "./public-path"),
		import(/* webpackChunkName: "y" */ "./plain")
	]);
	expect(x.default).toBe("string");
	expect(y.default).toBe(1);
});
