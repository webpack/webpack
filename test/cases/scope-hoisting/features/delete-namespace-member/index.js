import * as ns from "./module";

it("delete-namespace-member: should throw when deleting a namespace export", () => {
	expect(() => delete ns.value).toThrow(TypeError);
	expect(() => delete (ns.value)).toThrow(TypeError);
	expect(ns.value).toBe(1);
});

it("delete-namespace-member: should delete a property of a namespace export", () => {
	expect(delete ns.object.property).toBe(true);
	expect(ns.object).toEqual({});
});
