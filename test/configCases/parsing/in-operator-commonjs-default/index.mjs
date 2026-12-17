import data from "./data.cjs";
import mutated from "./mutated.cjs";

it("should keep the prototype keys of a CommonJS default import", () => {
	expect(["foo" in data, "valueOf" in data, "toString" in data]).toEqual([
		true,
		true,
		true
	]);
});

it("should see keys a CommonJS default import gains or loses at runtime", () => {
	mutated.bar = 2;
	delete mutated.foo;
	expect([
		"foo" in mutated,
		"bar" in mutated,
		"valueOf" in mutated,
		"toString" in mutated
	]).toEqual([false, true, true, true]);
});
