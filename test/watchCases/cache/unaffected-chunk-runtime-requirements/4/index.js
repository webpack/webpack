it("should keep a requirement a hook adds to a cached module after its turn", async () => {
	const [x, y, z] = await Promise.all([
		import(/* webpackChunkName: "x" */ "./public-path"),
		import(/* webpackChunkName: "y" */ "./plain"),
		import(/* webpackChunkName: "z" */ "./trigger")
	]);
	expect(x.default).toBe("string");
	expect(y.default).toBe(1);
	expect(z.default).toBe(2);
});
