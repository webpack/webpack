it("should load a `#` external through a dynamic import", async () => {
	const { value } = await import(/* webpackIgnore: false */ "external");
	expect(value).toBe("hash-import");
});
