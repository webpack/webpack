import { save as saveCommonJs, saveSource } from "./cjs";

const NODE_ENV = '({"NODE_ENV":"test"})';
const unminified = !__STATS__.assets.some(
	/** @param {import("../../../../").StatsAsset} asset */
	asset => asset.info.minimized
);

// the shape `debug/src/node.js` writes `process.env.DEBUG` in (issue 24086)
function save(namespaces) { process.env.DEBUG = namespaces; }

it("should keep an assignment to a missing member a member target in an ES module (issue 24086)", function () {
	if (unminified) {
		expect(save.toString()).toBe(
			`function save(namespaces) { ${NODE_ENV}.DEBUG = namespaces; }`
		);
	}
	expect(() => save("x")).not.toThrow();
	expect((process.env.DEBUG = "x")).toBe("x");
});

it("should keep an assignment to a missing member a member target in a CommonJS module (issue 24086)", function () {
	if (unminified) {
		expect(saveSource()).toBe(
			`function (namespaces) { ${NODE_ENV}.DEBUG = namespaces; return namespaces; }`
		);
	}
	expect(saveCommonJs("x")).toBe("x");
});

it("should still read a missing member as undefined without inlining the object (issue 21040)", function () {
	const read = function () { return process.env.DEBUG; };
	const readAfterWrite = function () { process.env.DEBUG = "x"; return process.env.DEBUG; };
	if (unminified) {
		expect(read.toString()).toBe("function () { return (void 0); }");
		expect(readAfterWrite.toString()).toBe(
			`function () { ${NODE_ENV}.DEBUG = "x"; return (void 0); }`
		);
	}
	expect(read()).toBeUndefined();
	expect(readAfterWrite()).toBeUndefined();
});

it("should keep a read of a missing member on the right of an assignment undefined", function () {
	const f = function (v) { process.env.A = process.env.MISSING; };
	const g = function (v) { return process.env.A = process.env.B = v; };
	if (unminified) {
		expect(f.toString()).toBe(`function (v) { ${NODE_ENV}.A = (void 0); }`);
		expect(g.toString()).toBe(
			`function (v) { return ${NODE_ENV}.A = ${NODE_ENV}.B = v; }`
		);
	}
	expect(() => f()).not.toThrow();
	expect(g("v")).toBe("v");
});

it("should keep a compound assignment to a missing member a member target", function () {
	const add = function () { return process.env.COUNT += 1; };
	const concat = function () { return process.env.TEXT += "a"; };
	const shift = function () { return process.env.COUNT <<= 1; };
	if (unminified) {
		expect(add.toString()).toBe(`function () { return ${NODE_ENV}.COUNT += 1; }`);
		expect(concat.toString()).toBe(`function () { return ${NODE_ENV}.TEXT += "a"; }`);
		expect(shift.toString()).toBe(`function () { return ${NODE_ENV}.COUNT <<= 1; }`);
	}
	expect(add()).toBeNaN();
	expect(concat()).toBe("undefineda");
	expect(shift()).toBe(0);
});

it("should keep an update of a missing member a member target", function () {
	const postIncrement = function () { return process.env.COUNT++; };
	const preIncrement = function () { return ++process.env.COUNT; };
	const postDecrement = function () { return process.env.COUNT--; };
	const preDecrement = function () { return --process.env.COUNT; };
	if (unminified) {
		expect(postIncrement.toString()).toBe(`function () { return ${NODE_ENV}.COUNT++; }`);
		expect(preIncrement.toString()).toBe(`function () { return ++${NODE_ENV}.COUNT; }`);
		expect(postDecrement.toString()).toBe(`function () { return ${NODE_ENV}.COUNT--; }`);
		expect(preDecrement.toString()).toBe(`function () { return --${NODE_ENV}.COUNT; }`);
	}
	expect(postIncrement()).toBeNaN();
	expect(preIncrement()).toBeNaN();
	expect(postDecrement()).toBeNaN();
	expect(preDecrement()).toBeNaN();
});

it("should keep a missing member written by destructuring a member target", function () {
	const array = function () { [process.env.A, process.env.B] = [1, 2]; };
	const object = function () { ({ a: process.env.A, b: process.env.B } = { a: 1, b: 2 }); };
	const arrayDefault = function () { [process.env.C = 1] = []; };
	const objectDefault = function () { ({ d: process.env.D = 2 } = {}); };
	const nested = function () { [{ e: [process.env.E] }] = [{ e: [1] }]; };
	const arrayRest = function () { [...process.env.LIST] = [1]; };
	if (unminified) {
		expect(array.toString()).toBe(
			`function () { [${NODE_ENV}.A, ${NODE_ENV}.B] = [1, 2]; }`
		);
		expect(object.toString()).toBe(
			`function () { ({ a: ${NODE_ENV}.A, b: ${NODE_ENV}.B } = { a: 1, b: 2 }); }`
		);
		expect(arrayDefault.toString()).toBe(`function () { [${NODE_ENV}.C = 1] = []; }`);
		expect(objectDefault.toString()).toBe(
			`function () { ({ d: ${NODE_ENV}.D = 2 } = {}); }`
		);
		expect(nested.toString()).toBe(
			`function () { [{ e: [${NODE_ENV}.E] }] = [{ e: [1] }]; }`
		);
		expect(arrayRest.toString()).toBe(`function () { [...${NODE_ENV}.LIST] = [1]; }`);
	}
	expect(() => array()).not.toThrow();
	expect(() => object()).not.toThrow();
	expect(() => arrayDefault()).not.toThrow();
	expect(() => objectDefault()).not.toThrow();
	expect(() => nested()).not.toThrow();
	expect(() => arrayRest()).not.toThrow();
});

it("should keep a missing member beside an object rest element a member target", function () {
	const objectRest = function (obj, /** @type {{value?: {b: number, c: number}}} */ rest) { ({ a: process.env.A, ...rest.value } = obj); return rest.value; };
	if (unminified) {
		expect(objectRest.toString()).toMatch(`({ a: ${NODE_ENV}.A, ...`);
	}
	expect(objectRest({ a: 1, b: 2, c: 3 }, {})).toEqual({ b: 2, c: 3 });
});

it("should keep the binding of a for-in or for-of loop a member target", function () {
	const forIn = function (obj) { var count = 0; for (process.env.KEY in obj) count++; return count; };
	const forOf = function (list) { var count = 0; for (process.env.KEY of list) count++; return count; };
	if (unminified) {
		expect(forIn.toString()).toBe(
			`function (obj) { var count = 0; for (${NODE_ENV}.KEY in obj) count++; return count; }`
		);
		expect(forOf.toString()).toBe(
			`function (list) { var count = 0; for (${NODE_ENV}.KEY of list) count++; return count; }`
		);
	}
	expect(forIn({ a: 1, b: 2 })).toBe(2);
	expect(forOf([1, 2, 3])).toBe(3);
});

it("should keep a parenthesized or computed missing member a member target", function () {
	const parenthesized = function (v) { (process.env.DEBUG) = v; };
	const computed = function (v) { process.env["DEBUG"] = v; };
	if (unminified) {
		expect(parenthesized.toString()).toBe(`function (v) { (${NODE_ENV}.DEBUG) = v; }`);
		expect(computed.toString()).toBe(`function (v) { ${NODE_ENV}["DEBUG"] = v; }`);
	}
	expect(() => parenthesized("x")).not.toThrow();
	expect(() => computed("x")).not.toThrow();
});

it("should still cut the chain at a missing member that is not the one written", function () {
	const deep = function () { process.env.MISSING.DEEP = 1; };
	const deepUpdate = function () { process.env.MISSING.DEEP++; };
	if (unminified) {
		expect(deep.toString()).toBe("function () { (void 0).DEEP = 1; }");
		expect(deepUpdate.toString()).toBe("function () { (void 0).DEEP++; }");
	}
	expect(() => deep()).toThrow(TypeError);
	expect(() => deepUpdate()).toThrow(TypeError);
});

it("should keep a write to a missing member of a nested or dotted definition a member target", function () {
	const sub = function () { OBJECT.SUB.missing = 2; };
	const root = function () { OBJECT.MISSING = 2; };
	const dotted = function () { OBJECT.DOTTED.c = 3; };
	if (unminified) {
		expect(sub.toString()).toBe('function () { ({"a":1}).missing = 2; }');
		expect(root.toString()).toBe(
			'function () { ({"SUB":{"a":1},"DOTTED":{"b":2}}).MISSING = 2; }'
		);
		expect(dotted.toString()).toBe('function () { ({"b":2}).c = 3; }');
	}
	expect(() => sub()).not.toThrow();
	expect(() => root()).not.toThrow();
	expect(() => dotted()).not.toThrow();
	expect(OBJECT.SUB.missing).toBeUndefined();
	expect(OBJECT.MISSING).toBeUndefined();
});

it("should keep a write to a missing member of an import.meta definition a member target", function () {
	const write = function (v) { import.meta.custom.b = v; };
	const read = function () { return import.meta.custom.b; };
	if (unminified) {
		expect(write.toString()).toBe('function (v) { ({"a":1}).b = v; }');
		expect(read.toString()).toBe("function () { return (void 0); }");
	}
	expect(() => write("x")).not.toThrow();
	expect(read()).toBeUndefined();
});

it("should leave a write through a local binding of the defined name alone", function () {
	const f = function (process) { process.env.DEBUG = 1; return process.env.DEBUG; };
	if (unminified) {
		expect(f.toString()).toBe(
			"function (process) { process.env.DEBUG = 1; return process.env.DEBUG; }"
		);
	}
	expect(f({ env: {} })).toBe(1);
});

it("should keep delete of a missing member valid", function () {
	const f = function () { return delete process.env.DEBUG; };
	if (unminified) {
		expect(f.toString()).toBe("function () { return delete (void 0); }");
	}
	expect(f()).toBe(true);
});
