import spawn from "./spawn";

it("should rebuild the worker's parent when the additional entries change", () => {
	expect(typeof spawn).toBe("function");
	const injected = STATS_JSON.modules.filter((module) =>
		/injected\.js$/.test(module.name)
	);
	expect(injected).toHaveLength(0);
});
