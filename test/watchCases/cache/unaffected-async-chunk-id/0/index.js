import load from "./importer";

it("should load an async chunk by the id it has in this build", async () => {
	const { default: value } = await load();
	expect(value).toBe(42);
});
