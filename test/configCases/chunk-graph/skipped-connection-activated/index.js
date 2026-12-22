it("should share an async module that re-exports from another entry", async () => {
	const api = await import("./api");

	expect(api.name).toBe("api");
	expect(await api.load()).toBe("api");
});
