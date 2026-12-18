import * as ns from "./barrel";

it("keeps runtime exports in the reexported namespace", () => {
	expect(Object.keys(ns).sort()).toEqual(["a", "v"]);
	expect(Reflect.get(ns, "v")).toBe(5);
	expect(ns.a).toBe(3);
});

it("keeps the barrel in the same concatenation as its importer", () => {
	const group = __STATS__.children[__STATS_I__].modules.find(
		(module) =>
			module.modules &&
			module.modules.some((inner) => inner.name === "./index.js")
	);
	expect(group).toBeDefined();
	expect(group.modules.map((module) => module.name)).toContain("./barrel.js");
});
