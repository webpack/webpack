import * as ns from "./barrel";

it("keeps runtime exports in the reexported namespace", () => {
	expect(Object.keys(ns).sort()).toEqual(["a", "v"]);
	expect(Reflect.get(ns, "v")).toBe(5);
	expect(ns.a).toBe(3);
});
