it("should not export an inlined re-export of a linked module", async () => {
	const a = await import(/* webpackChunkName: "page-a" */ "./page-a.js");
	const b = await import(/* webpackChunkName: "page-b" */ "./page-b.js");
	expect(a.ns.other).toBe("other");
	expect(b.run()).toEqual({ l: 1 });
});
