it("should load the split chunks", () =>
	Promise.all([
		import(/* webpackChunkName: "a" */ "./chunk-a"),
		import(/* webpackChunkName: "b" */ "./chunk-b"),
		import(/* webpackChunkName: "c" */ "./chunk-c")
	]).then(([a, b, c]) => {
		expect(a.default).toBe("z1a1");
		expect(b.default).toBe("z1a1z2a2");
		expect(c.default).toBe("z2a2");
	}));
