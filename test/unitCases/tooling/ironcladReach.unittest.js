"use strict";

const fs = require("fs");
const path = require("path");

const [major] = process.versions.node.split(".").map(Number);

// The compiler runs on the Node.js versions Binaryen does.
const describeCompiled = major >= 18 ? describe : describe.skip;

// Uses each global with no other named: what it needs has to come with it.
/** @type {Record<string, string>} */
const PROGRAMS = {
	AggregateError: 'new AggregateError([1], "a").errors[0]',
	Array: "Array.from({ length: 2 }, (_item, i) => i).concat([3]).join()",
	ArrayBuffer: "new ArrayBuffer(8).slice(2).byteLength",
	AsyncDisposableStack: "typeof new AsyncDisposableStack().defer",
	Atomics: "Atomics.add(new Int32Array(2), 0, 5)",
	BigInt: "String(BigInt(12) ** 20n)",
	BigInt64Array: "String(new BigInt64Array([1n, -2n]))",
	Boolean: "new Boolean(false).toString()",
	DataView: "new DataView(new ArrayBuffer(8)).getInt16(0)",
	Date: "new Date(0).toISOString()",
	DisposableStack: "new DisposableStack().disposed",
	Error: 'String(new Error("a"))',
	EvalError: 'String(new EvalError("a"))',
	FinalizationRegistry:
		"new FinalizationRegistry(() => {}).register({}, 1) === undefined",
	Float32Array: "new Float32Array([1.5, 2.1])[1]",
	Infinity: "-Infinity",
	Int8Array: "Int8Array.of(1, 300).join()",
	Intl: 'new Intl.NumberFormat("en-US").format(1234567.891)',
	Iterator: "Iterator.from([1, 2]).map((item) => item * 2).toArray()",
	JSON: 'JSON.stringify(JSON.parse("[1,{\\"a\\":null}]"))',
	Map: 'new Map([["a", 1]]).get("a")',
	Math: "Math.max(1, 3) + Math.hypot(3, 4)",
	NaN: "NaN",
	Number: 'Number("12").toFixed(2)',
	Object: "Object.keys({ a: 1, b: 2 })",
	Promise: "Promise.all([1, Promise.resolve(2)])",
	Proxy: "new Proxy({}, { get: () => 3 }).a",
	RangeError: 'String(new RangeError("a"))',
	ReferenceError: 'String(new ReferenceError("a"))',
	Reflect: 'Reflect.ownKeys({ a: 1 }).concat(Reflect.has([], "map"))',
	RegExp: 'new RegExp("(1+)2", "g").exec("31112").index',
	Set: "[...new Set([1, 2, 1])]",
	SharedArrayBuffer: "new SharedArrayBuffer(4).byteLength",
	String: "String.fromCharCode(97).padStart(3)",
	SuppressedError: 'new SuppressedError(1, 2, "a").suppressed',
	Symbol: 'Symbol.for("a").description',
	SyntaxError: 'String(new SyntaxError("a"))',
	Temporal: 'String(Temporal.PlainDate.from("2024-01-31").add({ months: 1 }))',
	TypeError: 'String(new TypeError("a"))',
	URIError: 'String(new URIError("a"))',
	Uint8Array: "new Uint8Array([3, 1, 2]).sort()",
	WeakMap: "new WeakMap().has({})",
	WeakRef: "typeof new WeakRef({}).deref()",
	WeakSet: "new WeakSet().has({})",
	clearTimeout: "clearTimeout(1)",
	console: "typeof console.log",
	decodeURIComponent: 'decodeURIComponent("%C3%A9")',
	encodeURI: 'encodeURI("a b")',
	escape: 'escape("é")',
	globalThis: "typeof globalThis.Map",
	isNaN: 'isNaN("a")',
	parseFloat: 'parseFloat("1.5a")',
	parseInt: 'parseInt("ff", 16)',
	queueMicrotask: "queueMicrotask(() => {})",
	setTimeout: "clearTimeout(setTimeout(() => {}, 0))",
	undefined: "undefined",
	unescape: 'unescape("%E9")'
};

// What syntax brings with nothing named, and what a program finds by itself.
/** @type {Record<string, string>} */
const SYNTAX = {
	"a generator": "[...(function* () { yield 1; yield* [2, 3]; })()]",
	"an async function": "(async () => { await null; return 1; })()",
	"an async generator":
		"(async () => { let all = 0; for await (const item of (async function* () { yield 1; yield 2; })()) all += item; return all; })()",
	"a regular expression": '/b(.)/.exec("abc")[1]',
	"a method that makes one": '"abc".match("b(.)")[1]',
	"a class of its own":
		"new (class A extends (class { get [Symbol.toStringTag]() { return 'B'; } }) {})() + ''",
	"a template": "((parts, a) => parts.raw.join() + a)`a\\n${1}b`",
	destructuring:
		"(([a, ...b], { c, ...d }) => [a, b, c, d])([1, 2], { c: 3, d: 4 })",
	arguments: "(function () { return arguments.length; })(1, 2)",
	"a name computed": '((name) => [3, 1, 2]["s" + name]().join())("ort")',
	"a number for people":
		'(1234.5).toLocaleString("en-US", { style: "currency", currency: "EUR" })',
	"a date for people":
		'new Date(0).toLocaleDateString("en-US", { timeZone: "UTC", dateStyle: "full" })',
	"a comparison for people":
		'["a10", "B", "a9"].sort((a, b) => a.localeCompare(b, "en", { numeric: true }))',
	"a constructor found":
		"[(5).constructor.name, [].constructor.name, (() => {}).constructor.name]",
	"a big integer":
		"((a) => [a + 2n, -a, a ** 3n, a > 2, typeof a, a == 5].map(String))(5n)",
	"a power": "((a) => { let b = a; b **= 3; return [a ** 0.5, b]; })(4)",
	"a big integer of a view":
		"new DataView(new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]).buffer).getBigInt64(0).toString()",
	"a big integer of a computed name":
		'((name) => String(new DataView(new ArrayBuffer(8))["get" + name](0)))("BigInt64")',
	"default values of a pattern":
		"(({ a = 1, b: { c = a } = {} }) => [a, c])({ b: {} }).concat(Reflect.ownKeys({ d: 1 }))",
	"an own error":
		"(() => { try { null.a; } catch (err) { return err.constructor.name + err; } })()",
	"an accessor of the prototype": "({}).__proto__ === Object.prototype"
};

describeCompiled(
	"what an ironclad program carries of the dynamic library",
	() => {
		/**
		 * @param {string} code a program
		 * @param {import("../../../tooling/ironclad/dynamic/index").DynamicOptions=} options how it is compiled
		 * @returns {Promise<{ binary: Uint8Array, exports: (...values: (string | Uint8Array | bigint)[]) => number | string | string[] }>} it, compiled and run
		 */
		const run = async (code, options = {}) => {
			const { compileDynamic } = require("../../../tooling/ironclad/dynamic");
			const { instantiate } = require("../../../tooling/ironclad/dynamic/host");

			const compiled = await compileDynamic(
				[{ code, file: "program.js", goal: "commonjs" }],
				{ optimize: false, ...options }
			);
			return {
				binary: compiled.binary,
				exports:
					/** @type {(...values: (string | Uint8Array | bigint)[]) => number | string | string[]} */ (
						instantiate(compiled).exports
					)
			};
		};

		beforeAll(
			() => require("../../../tooling/ironclad/dynamic").loadLibrary(),
			300000
		);

		for (const [name, code] of [
			...Object.entries(PROGRAMS),
			...Object.entries(SYNTAX)
		]) {
			it(`has all that ${name} needs`, async () => {
				const source = `module.exports = () => ${code};`;
				const { exports: compiled } = await run(source);
				/** @type {{ exports: () => number | string | undefined }} */
				const module = { exports: () => undefined };
				const isKnown =
					name in SYNTAX ||
					Object.prototype.hasOwnProperty.call(globalThis, name);
				if (isKnown) new Function("module", source)(module);
				const actual = await compiled();
				if (isKnown) expect(actual).toEqual(await module.exports());
				else expect(actual).toBeDefined();
			}, 60000);
		}

		it("has every global the library defines among those tried", async () => {
			const { exports: names } = await run(
				"module.exports = () => Object.getOwnPropertyNames(globalThis);"
			);
			const tried = new Set(Object.keys(PROGRAMS));
			const alike =
				/^(?:(?:Uint|Int|Float|BigUint|Uint8Clamped)\d*(?:Clamped)?Array|clear\w+|set\w+|decodeURI|encodeURIComponent|isFinite|global|print|eval|Function)$/;
			expect(
				/** @type {string[]} */ (names()).filter(
					(name) => !tried.has(name) && !alike.test(name)
				)
			).toEqual([]);
		}, 60000);

		it("has all that modules need", async () => {
			const { compileDynamic } = require("../../../tooling/ironclad/dynamic");
			const { instantiate } = require("../../../tooling/ironclad/dynamic/host");

			const imports = new Map([["./b", 1]]);
			/** @type {string[]} */
			const printed = [];
			instantiate(
				await compileDynamic(
					[
						{
							code: 'import * as all from "./b"; import { one } from "./b"; print(one + Object.keys(all).join()); import("./b").then((found) => print(found.one)); print(await 3);',
							file: "a.js",
							goal: "module",
							imports
						},
						{
							code: "export let one = 1; export const two = 2;",
							file: "b.js",
							goal: "module",
							isImported: true
						}
					],
					{ optimize: false }
				),
				{ print: (text) => printed.push(text) }
			);
			expect(printed.sort()).toEqual(["1", "1one,two", "3"]);
		}, 60000);

		it("has what only a computed name of a shared global object asks for", async () => {
			const { exports: compiled } = await run(
				'module.exports = () => { const root = (function () { return this; })(); return typeof root["Weak" + "Map"]; };'
			);
			expect(compiled()).toBe("function");
		}, 60000);

		it("has what Temporal and Intl need of one another, and nothing else of them", async () => {
			const options = { optimize: true };
			const { binary: date, exports: added } = await run(
				'module.exports = () => String(Temporal.PlainDate.from("2024-01-31").add({ months: 1 }));',
				options
			);
			expect(added()).toBe("2024-02-29");
			const { binary: written, exports: text } = await run(
				'module.exports = () => Temporal.PlainDate.from("2024-01-31").toLocaleString("en-US", { dateStyle: "full" });',
				options
			);
			expect(text()).toBe("Wednesday, January 31, 2024");
			const { binary: all, exports: whole } = await run(
				"module.exports = (part, name) => [typeof globalThis[part][name], typeof Temporal, typeof Intl];",
				options
			);
			expect(whole("Temporal", "ZonedDateTime")).toEqual([
				"function",
				"object",
				"object"
			]);
			expect(whole("Intl", "Segmenter")).toEqual([
				"function",
				"object",
				"object"
			]);
			expect(date.length).toBeLessThan(written.length);
			expect(written.length).toBeLessThan(all.length / 2);
		}, 120000);

		it("has the classes of Temporal that only another one makes", async () => {
			const { exports: compiled } = await run(
				'module.exports = () => [String(Temporal.PlainDate.from("2024-01-31").until("2024-03-01")), String(Temporal.PlainDate.from("2024-01-31").toZonedDateTime("UTC"))];'
			);
			expect(compiled()).toEqual(["P30D", "2024-01-31T00:00:00+00:00[UTC]"]);
			const { exports: converted } = await run(
				"module.exports = () => String(new Date(0).toTemporalInstant());"
			);
			expect(converted()).toBe("1970-01-01T00:00:00Z");
		}, 60000);

		it("leaves out what is not reached", async () => {
			const { binary } = await run("console.log.name;", { optimize: true });
			expect(binary.length).toBeLessThan(100000);
			expect(
				WebAssembly.Module.exports(new WebAssembly.Module(binary)).length
			).toBeGreaterThan(0);
		}, 60000);

		it("tells what a host gives a program without the built-in for it", async () => {
			const code = "module.exports = (bytes) => bytes[0] + bytes.length;";
			const { exports: without } = await run(code);
			const { exports: withIt } = await run(code, { globals: ["Uint8Array"] });
			expect(() => without(new Uint8Array([5]))).toThrow(/names no built-in/);
			expect(withIt(new Uint8Array([5]))).toBe(6);
			const big = "module.exports = (value) => typeof value;";
			const { exports: withoutBig } = await run(big);
			const { exports: withBig } = await run(big, { globals: ["BigInt"] });
			expect(() => withoutBig(BigInt(5))).toThrow(/among `globals`/);
			expect(withBig(BigInt(5))).toBe("bigint");
		}, 60000);

		it("has short messages of errors of the same classes", async () => {
			const code = `module.exports = () => [
				() => null.a,
				() => { null.a = 1; },
				() => missing,
				() => { const a = 1; a = 2; },
				() => { a; let a; },
				() => (5)(),
				() => new (() => {})(),
				() => new Array(-1),
				() => { "use strict"; Object.freeze([1]).push(2); },
				() => Function.prototype.call.call(5),
				() => 1n / 0n,
				() => 1n + 1,
				() => BigInt("a"),
				() => [...5],
				() => { const { a } = null; },
				() => "a" in 5,
				() => { const call = () => call() + 1; call(); },
				() => { throw new SyntaxError("own"); }
			].map((run) => { try { run(); } catch (err) { return err.constructor.name + ": " + err.message; } return "none"; });`;
			const { binary, exports: long } = await run(code);
			const { binary: small, exports: short } = await run(code, {
				hasShortMessages: true
			});
			const longs = /** @type {string[]} */ (long());
			const classOf = (/** @type {string} */ text) => text.split(":", 1)[0];
			const shorts = /** @type {string[]} */ (short());
			expect(shorts.map(classOf)).toEqual(longs.map(classOf));
			expect(longs[0]).toBe(
				"TypeError: Cannot read properties of null (reading 'a')"
			);
			expect(shorts[0]).toBe("TypeError: Failure 2");
			expect(shorts[shorts.length - 1]).toBe("SyntaxError: own");
			expect(small.length).toBeLessThan(binary.length - 10000);
		}, 60000);

		it("has the class of every short message", () => {
			const source = fs.readFileSync(
				path.join(
					__dirname,
					"../../../tooling/ironclad/dynamic/library/errors.js"
				),
				"utf8"
			);
			const [, messages] = /** @type {RegExpExecArray} */ (
				/const MESSAGES = \{([^]*?)\n\};/.exec(source)
			);
			/** @type {Record<string, string>} */
			const letters = {};
			for (const [, number, letter] of messages.matchAll(/^\t(\d+): "(\w)/gm)) {
				if (letter !== "T") letters[number] = letter;
			}
			const [, short] = /** @type {RegExpExecArray} */ (
				/const shortLetterOf = ([^]*?)\n\};/.exec(source)
			);
			/** @type {Record<string, string>} */
			const found = {};
			for (const [group, letter] of short.matchAll(
				/(?:\t+case \d+:\n)+\t+return "(\w)"/g
			)) {
				for (const [number] of group.matchAll(/\d+/g)) found[number] = letter;
			}
			expect(found).toEqual(letters);
		});

		it("gives the source of a function where a program keeps it", async () => {
			const code =
				"module.exports = () => { const named = (a) => a; return String(named); };";
			const { exports: without } = await run(code);
			const { exports: withIt } = await run(code, { keepSource: true });
			expect(without()).toBe("function named() { [native code] }");
			expect(withIt()).toBe("(a) => a");
		}, 60000);

		it("takes a program at its word that it names all it asks for", async () => {
			const code =
				'module.exports = (name) => [typeof ["a"][name], ["a"].map((item) => item).join()];';
			const { exports: careful } = await run(code);
			const { exports: named } = await run(code, { assumesNames: true });
			expect(careful("flat")).toEqual(["function", "a"]);
			expect(named("flat")).toEqual(["undefined", "a"]);
			expect(named("map")).toEqual(["function", "a"]);
		}, 60000);
	}
);
