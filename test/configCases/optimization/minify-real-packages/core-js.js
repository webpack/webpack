const configure = require("core-js/configurator");
const originalMap = globalThis.Map;
const originalSet = globalThis.Set;
const originalFrom = Array.from;
let arrayFrom;
let MapImplementation;
let SetImplementation;

configure({ usePolyfill: ["Array.from", "Map", "Set"] });
try {
	arrayFrom = require("core-js/actual/array/from");
	MapImplementation = require("core-js/actual/map");
	SetImplementation = require("core-js/actual/set");
} finally {
	// Node bundles share the test realm; keep later scenarios on its built-ins.
	globalThis.Map = originalMap;
	globalThis.Set = originalSet;
	Array.from = originalFrom;
	configure({ useFeatureDetection: ["Array.from", "Map", "Set"] });
}

it("core-js selects the bundled polyfills instead of native implementations", () => {
	expect(arrayFrom).not.toBe(originalFrom);
	expect(MapImplementation).not.toBe(originalMap);
	expect(SetImplementation).not.toBe(originalSet);
});

it("core-js builds collections from iterables and maps their values", () => {
	const map = new MapImplementation([
		["a", 2],
		["b", 3]
	]);
	map.set("a", 4);
	expect(arrayFrom(map, ([key, value]) => `${key}:${value}`)).toEqual([
		"a:4",
		"b:3"
	]);
	expect(arrayFrom(new SetImplementation([NaN, NaN, 0, -0, 2]))).toEqual([
		NaN,
		0,
		2
	]);
	expect(arrayFrom("A\u{1F600}B")).toEqual(["A", "\u{1F600}", "B"]);
});

it("core-js closes an iterator when its mapper throws", () => {
	let closed = false;
	const iterable = {
		[Symbol.iterator]() {
			return {
				next() {
					return { value: 1, done: false };
				},
				return() {
					closed = true;
					return { done: true };
				}
			};
		}
	};
	expect(() =>
		arrayFrom(iterable, () => {
			throw new Error("stop");
		})
	).toThrow("stop");
	expect(closed).toBe(true);
});
