it("should load the split chunks", () =>
	Promise.all([
		import(/* webpackChunkName: "a" */ "./chunk-a"),
		import(/* webpackChunkName: "b" */ "./chunk-b"),
		import(/* webpackChunkName: "c" */ "./chunk-c"),
		import(/* webpackChunkName: "d" */ "./chunk-d"),
		import(/* webpackChunkName: "e" */ "./chunk-e"),
		import(/* webpackChunkName: "f" */ "./chunk-f")
	]).then((chunks) => {
		expect(chunks.map((chunk) => chunk.default)).toEqual([
			"z1a1",
			"z1a1",
			"z1a1z2a2",
			"z1a1z2a2",
			"z2a2",
			"z2a2"
		]);
	}));
