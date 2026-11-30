it("should keep an import() named like the runtime chunk out of that chunk", async () => {
	expect(__webpack_modules__[require.resolveWeak("./lazy")]).toBe(undefined);
	const { default: value } = await import(
		/* webpackChunkName: "runtime" */ "./lazy"
	);
	expect(value).toBe("lazy");
});
