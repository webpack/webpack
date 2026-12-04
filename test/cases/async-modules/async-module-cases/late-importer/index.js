it("late-importer: should make a late importer wait for an async module that has not resumed", async () => {
	const { late } = await require("./main");
	expect((await late).default).toBe("late shared root");
});
