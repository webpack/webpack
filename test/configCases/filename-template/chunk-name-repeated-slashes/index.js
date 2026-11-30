it("should load a lazy chunk whose name holds repeated slashes", async () => {
	const { default: value } = await import(
		/* webpackChunkName: "img//../lazy" */ "./value"
	);
	expect(value).toBe(42);
	const stats = __STATS__;
	const chunk = stats.chunks.find(chunk => chunk.names.includes("img//../lazy"));
	expect(chunk.files).toEqual(["img/../lazy.js"]);
});
