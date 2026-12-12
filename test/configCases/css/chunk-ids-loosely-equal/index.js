it("should load a chunk whose id reads as the same number as another's", () =>
	import(/* webpackChunkName: "00" */ "./chunk").then(module => {
		expect(module.default).toBe("chunk");
	}));
