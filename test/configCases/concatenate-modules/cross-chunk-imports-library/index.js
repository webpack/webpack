const loading = import("./library.mjs");

it("should keep a library's exports live beside a module another chunk imports", async () => {
	const library = await loading;
	expect(library.value).toBe(0);
	library.mutate();
	expect(library.value).toBe(1);
	const page = await library.loadPage();
	expect(page.run()).toBe(library.own());
});

it("should keep the library's entry chunk in the registry", () => {
	const shared = __STATS__.modules.find((module) => module.name === "./shared.js");
	expect(
		(shared.optimizationBailout || []).filter((reason) =>
			reason.startsWith("Cross-chunk imports bailout: ")
		)
	).toEqual([
		"Cross-chunk imports bailout: entry chunk exports a library, whose live bindings need the entry inlined"
	]);
});
