import { useA } from "./flag";

/**
 * @param {number} n which module to load
 * @returns {Promise<{ default: string }>} the module namespace
 */
const pick = n => import(n === 1 ? "./a" : "./b");

/**
 * @param {number} n which module to load
 * @returns {Promise<{ default: string }>} the module namespace
 */
const pickNested = n => import(n === 1 ? "./a" : n === 2 ? "./b" : "./c");

/**
 * @param {number} n which module to load
 * @returns {Promise<{ default: string }>} the module namespace
 */
const pickEager = n =>
	import(/* webpackMode: "eager" */ n === 1 ? "./a" : "./b");

it("should load each branch of a conditional import()", () =>
	Promise.all([pick(1), pick(2)]).then(([a, b]) => {
		expect(a.default).toBe("a");
		expect(b.default).toBe("b");
	}));

it("should load each branch of a nested conditional import()", () =>
	Promise.all([pickNested(1), pickNested(2), pickNested(3)]).then(
		([a, b, c]) => {
			expect(a.default).toBe("a");
			expect(b.default).toBe("b");
			expect(c.default).toBe("c");
		}
	));

it("should evaluate an imported binding in the condition", () =>
	import(useA ? "./a" : "./b").then(module => {
		expect(module.default).toBe("a");
	}));

it("should load each branch in eager mode", () =>
	Promise.all([pickEager(1), pickEager(2)]).then(([a, b]) => {
		expect(a.default).toBe("a");
		expect(b.default).toBe("b");
	}));

it("should keep the exports a branch destructures", () =>
	Promise.all([1, 2].map(n =>
		import(n === 1 ? "./a" : "./b").then(({ named }) => named)
	)).then(names => {
		expect(names).toEqual(["a-named", "b-named"]);
	}));

it("should preserve ASI before a conditional import()", () =>
	new Promise((resolve, reject) => {
		const start = () => {};
		start()
		import(useA ? "./a" : "./b").then(resolve, reject);
	}).then(module => {
		expect(module.default).toBe("a");
	}));
