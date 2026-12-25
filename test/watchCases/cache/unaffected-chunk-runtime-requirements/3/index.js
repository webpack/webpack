it("should drop a requirement once the plugin stops adding it to a cached module", async () => {
	const [x, y] = await Promise.all([
		import(/* webpackChunkName: "x" */ "./public-path"),
		import(/* webpackChunkName: "y" */ "./plain")
	]);
	expect(x.default).toBe("string");
	expect(y.default).toBe(1);
});
