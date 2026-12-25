it("should drop a requirement once the hook stops adding it after its turn", async () => {
	const [x, y, z] = await Promise.all([
		import(/* webpackChunkName: "x" */ "./public-path"),
		import(/* webpackChunkName: "y" */ "./plain"),
		import(/* webpackChunkName: "z" */ "./trigger")
	]);
	expect(x.default).toBe("string");
	expect(y.default).toBe(1);
	expect(z.default).toBe(2);
});
