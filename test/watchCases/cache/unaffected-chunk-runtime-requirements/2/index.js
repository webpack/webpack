it("should keep a requirement a plugin adds to a cached module before the chunk unions", async () => {
	const [x, y] = await Promise.all([
		import(/* webpackChunkName: "x" */ "./public-path"),
		import(/* webpackChunkName: "y" */ "./plain")
	]);
	expect(x.default).toBe("string");
	expect(y.default).toBe(1);
});
