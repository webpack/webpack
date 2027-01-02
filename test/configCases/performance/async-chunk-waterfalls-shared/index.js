it("should run the modules of every chain", async () => {
	const a = await import(/* webpackChunkName: "a" */ "./a");
	const b = await a.load();
	const c = await b.load();
	const modal = await c.load();

	expect(a.shared).toBe(b.shared);
	expect(modal.default).toBe("modal");
});

export const loadModal = () =>
	import(/* webpackChunkName: "modal" */ "./modal");
export const loadOther = () =>
	import(/* webpackChunkName: "other" */ "./other");
