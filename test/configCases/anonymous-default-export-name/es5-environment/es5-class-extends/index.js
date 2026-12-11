import Derived from "./Derived";

it("es5-class-extends: should handle anonymous default class with extends in ES5 env", () => {
	const d = new Derived();
	expect(d.kind()).toBe("derived");
	if (KEEPS_NAMES) expect(Derived.name).toBe("default");
});
