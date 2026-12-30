it("should warn only for a namespace without a string conversion", () => {
	const url = new URL("./source.js", import.meta.url);
	expect(url).toBeInstanceOf(URL);
	expect(new URL("./common.js", import.meta.url).pathname).toMatch(/common\.png$/);
	expect(new URL("./custom.js", import.meta.url).pathname).toMatch(/custom\.png$/);
});
