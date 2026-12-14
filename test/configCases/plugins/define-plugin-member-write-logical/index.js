const NODE_ENV = '({"NODE_ENV":"test"})';

it("should keep a logical assignment to a missing member a member target (issue 24086)", function () {
	const nullish = function (v) { return process.env.DEBUG ??= v; };
	const or = function (v) { return process.env.DEBUG ||= v; };
	const and = function (v) { return process.env.DEBUG &&= v; };
	const deep = function (v) { process.env.MISSING.DEEP ??= v; };
	expect(nullish.toString()).toBe(`function (v) { return ${NODE_ENV}.DEBUG ??= v; }`);
	expect(or.toString()).toBe(`function (v) { return ${NODE_ENV}.DEBUG ||= v; }`);
	expect(and.toString()).toBe(`function (v) { return ${NODE_ENV}.DEBUG &&= v; }`);
	expect(deep.toString()).toBe("function (v) { (void 0).DEEP ??= v; }");
	expect(nullish("x")).toBe("x");
	expect(or("x")).toBe("x");
	expect(and("x")).toBeUndefined();
	expect(() => deep("x")).toThrow(TypeError);
});

it("should keep a read of a missing member in a logical assignment's value undefined", function () {
	const f = function () { return process.env.A ??= process.env.MISSING; };
	expect(f.toString()).toBe(`function () { return ${NODE_ENV}.A ??= (void 0); }`);
	expect(f()).toBeUndefined();
});
