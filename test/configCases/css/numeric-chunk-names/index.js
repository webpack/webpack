it("should only load CSS for the chunk that contains it", async () => {
	const loading = import(/* webpackChunkName: "01" */ "./file.js");
	expect(document.getElementsByTagName("link")).toHaveLength(0);
	expect((await loading).answer).toBe(42);
	await import(/* webpackChunkName: "1" */ "./style.css");
	expect(document.getElementsByTagName("link")).toHaveLength(1);
});
