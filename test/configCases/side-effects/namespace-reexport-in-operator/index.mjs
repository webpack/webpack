import * as api from "./api.mjs";

it("should find a CommonJS module re-exported as a namespace", () => {
	expect("properties" in api).toBe(true);
	expect("object" in api).toBe(true);
	expect("imported" in api).toBe(true);
});

it("should find an ES module re-exported as a namespace", () => {
	expect("esm" in api).toBe(true);
});

it("should not find a name that is not exported", () => {
	expect("missing" in api).toBe(false);
	expect("missing" in api.properties).toBe(false);
	expect("a" in api.properties).toBe(true);
});

it("should read a property inside a branch guarded by such a check", () => {
	let value;
	if ("properties" in api) value = api.properties.a;
	expect(value).toBe(1);
	expect("object" in api && api.object.a).toBe(1);
	expect("imported" in api ? api.imported.a : undefined).toBe(1);
});
