it("should keep a chunk's runtime requirements in step with a rebuilt module's", async () => {
	const x = await import(/* webpackChunkName: "x" */ "./x");
	expect(x.default).toBe(
		{ 0: 1, 1: 2, 2: "string", 3: "string", 4: "string", 5: 3 }[WATCH_STEP]
	);
});
