it("should point a cached consumer at the current public path", () => {
	const url = new URL("./data.txt", import.meta.url);
	expect(url.pathname).toBe(`v${WATCH_STEP * 1 + 1}/data.txt`);
});
