it("should load async chunks when the truncated contenthash would be numeric", async () => {
	const modules = await Promise.all([
		import(/* webpackChunkName: "a" */ "./a"),
		import(/* webpackChunkName: "b" */ "./b"),
		import(/* webpackChunkName: "c" */ "./c"),
		import(/* webpackChunkName: "d" */ "./d"),
		import(/* webpackChunkName: "e" */ "./e"),
		import(/* webpackChunkName: "f" */ "./f")
	]);

	expect(modules.map((m) => m.default)).toEqual(["a", "b", "c", "d", "e", "f"]);
});
