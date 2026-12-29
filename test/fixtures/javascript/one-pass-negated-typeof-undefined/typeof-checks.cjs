"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const os = require("os");
const { createHash } = require("crypto");
const { execFileSync } = require("child_process");
const { gzipSync } = require("zlib");
const { TraceMap, decodedMappings, originalPositionFor } = require("@jridgewell/trace-mapping");
const syntax = require("webpack").javascript.syntax;
/** @typedef {import("../../../../lib/javascript/syntax-parser").JavascriptProcessOptions & { mode: "minify" }} Options */
/** @typedef {import("../../../../lib/util/SourceProcessor").SourceMap} SourceMap */
/** @typedef {{ code: string, map: SourceMap }} Printed */
/** @typedef {InstanceType<typeof syntax.SourceProcessor>} Processor */
/** @typedef {"script" | "module"} Goal */
/** @typedef {{ id: number, name: string, file: string | null, actualGoal: Goal, sourceHash: string, options: Options, inactive: boolean, control: string[], expectedFirst: string | null, controlMaps: SourceMap[] | null, native: boolean }} Control */
/** @typedef {{ lines: string[], calls: string[][], threw: { constructor: string, name: string, message: string, intrinsicTypeError: boolean } | null, goal: Goal, namespace: string[] | null, probe: { strict: boolean, arguments: boolean } }} Observation */

/** @param {string} file a written support @returns {string} its exact source */
const input = (file) => fs.readFileSync(path.join(__dirname, file), "utf8");
/** @returns {Processor} the ordinary public compressor */
const create = () => new syntax.SourceProcessor().use(syntax.compressionPlugin).use(syntax.manglePlugin);
/** @returns {Processor} a public processor with no compression plugin */
const uncompressed = () => new syntax.SourceProcessor().use(syntax.manglePlugin);
/** @returns {Control[]} written controls, not a frozen runtime */
const controls = () => JSON.parse(input("typeof-controls.json"));
/** @param {SourceMap} map a full map @param {string} source the exact source @param {string} code emitted code @returns {void} */
const checkMap = (map, source, code) => {
	assert.equal(map.version, 3);
	assert.equal(map.file, "missing-typeof.js");
	assert.deepStrictEqual(map.sources, ["missing-typeof.js"]);
	assert.deepStrictEqual(map.sourcesContent, [source]);
	const trace = new TraceMap(map), original = source.split("\n"), emitted = code.split("\n");
	let count = 0;
	for (const [line, parts] of decodedMappings(trace).entries()) {
		let last = -1;
		for (const part of parts) {
			assert(part.length === 1 || part.length === 4 || part.length === 5);
			assert(line < emitted.length && part[0] >= last && part[0] >= 0 && part[0] <= emitted[line].length);
			last = part[0];
			if (part.length === 4 || part.length === 5) {
				assert.equal(part[1], 0);
				const originalLine = part[2], originalColumn = part[3];
				assert(originalLine >= 0 && originalLine < original.length && originalColumn >= 0 && originalColumn <= original[originalLine].length);
				if (part.length === 5) assert(part[4] >= 0 && part[4] < trace.names.length);
			}
			count++;
		}
	}
	assert(count > 0);
};
/** @param {string} source exact input @param {Options} options real controls @param {Processor=} processor a reusable processor @returns {Printed} checked output */
const print = (source, options, processor = create()) => {
	const result = processor.process(source, { ...options, source: "missing-typeof.js", content: source });
	checkMap(result.map, source, result.code);
	return result;
};
/** @param {string} source exact input @param {Options} options real controls @returns {Printed[]} all five phases */
const five = (source, options) => {
	const first = print(source, options);
	const next = print(first.code, { ...options, mangle: false });
	const plain = print(first.code, { ...options, compress: false, mangle: false });
	const renamed = print(first.code, { ...options, compress: false, mangle: true });
	return [first, next, plain, renamed, print(renamed.code, { ...options, compress: false, mangle: false })];
};
/** @param {Printed[]} results all current phases @param {Control} row the qualified control @returns {void} */
const checkControl = (results, row) => {
	for (const [a, b] of [[0, 1], [0, 2], [0, 3], [3, 4]])
		if (row.control[a] === row.control[b]) assert.equal(results[a].code, results[b].code);
	for (const [index, result] of results.entries()) {
		assert(Buffer.byteLength(result.code) <= Buffer.byteLength(row.control[index]));
		// This uses the host compressor; canonical Node24 gzip is qualified separately.
		assert(gzipSync(result.code, { level: 9 }).length <= gzipSync(row.control[index], { level: 9 }).length);
	}
	if (row.inactive) assert.deepStrictEqual(results.map((result) => result.code), row.control);
	else assert.equal(results[0].code, row.expectedFirst);
	if (row.controlMaps !== null)
		for (const [index, result] of results.entries()) assert.deepStrictEqual(result.map, row.controlMaps[index]);
};
/** @template T @param {(run: (code: string, goal: Goal) => Observation) => T} check strict observations @returns {T} checked result */
const withNative = (check) => {
	const directory = fs.mkdtempSync(path.join(os.tmpdir(), "webpack-missing-typeof-"));
	/** @type {Map<string, Observation>} */
	const cache = new Map();
	/** @param {string} code exact code @param {Goal} goal actual goal @returns {Observation} raw authored observations */
	const run = (code, goal) => {
		const key = goal + "\0" + code, known = cache.get(key);
		if (known !== undefined) return known;
		const file = path.join(directory, cache.size + (goal === "module" ? ".mjs" : ".js"));
		fs.writeFileSync(file, code);
		const args = process.versions.bun ? ["--smol"] : process.versions.deno
			? ["run", "--allow-read", "--allow-write", "--allow-env", "--allow-sys", "--v8-flags=--max-old-space-size=128"]
			: ["--max-old-space-size=128"];
		if (!process.versions.bun && !process.versions.deno && Number(process.versions.node.split(".")[0]) < 13) args.push("--experimental-modules");
		args.push(path.join(__dirname, "typeof-native.cjs"), file, goal);
		/** @type {{ inputHash: string, observation: Observation }} */
		const result = JSON.parse(execFileSync(process.execPath, args, { encoding: "utf8", timeout: 10000, env: { ...process.env, NODE_OPTIONS: "" } }));
		assert.equal(result.inputHash, createHash("sha256").update(code).digest("hex"));
		assert.equal(fs.readFileSync(file, "utf8"), code);
		assert.equal(result.observation.goal, goal);
		assert.deepStrictEqual(result.observation.probe, { strict: goal === "module", arguments: goal === "module" });
		cache.set(key, result.observation);
		return result.observation;
	};
	try { return check(run); }
	finally {
		for (const file of fs.readdirSync(directory)) fs.unlinkSync(path.join(directory, file));
		fs.rmdirSync(directory);
	}
};
/** @param {Control} row the original control @param {string} source exact source @param {Printed[]} results phases @param {(code: string, goal: Goal) => Observation} run strict native runner @returns {void} */
const nativeControl = (row, source, results, run) => {
	const original = run(source, row.actualGoal);
	assert.equal(original.threw, null);
	if (row.id < 8) assert.deepStrictEqual(original.lines, ["true false false true false true missing set true"]);
	if (row.id === 15) assert.deepStrictEqual(original.lines, ["true true", "Error authored exact"]);
	if (row.id === 19) assert.deepStrictEqual(original.lines, ["effect", "undefined"]);
	if (row.id === 37) assert.deepStrictEqual(original.lines, ["NaN"]);
	for (const code of row.control) assert.deepStrictEqual(run(code, row.actualGoal), original);
	for (const result of results) assert.deepStrictEqual(run(result.code, row.actualGoal), original);
};
/** @param {string} original unchanged original fixture @returns {{ profiles: number, maps: number, inactiveScript: number }} actual-goal and naming controls */
module.exports.checkOriginal = (original) => withNative((run) => {
	const rows = controls().filter((row) => row.id < 8);
	let inactiveScript = 0;
	for (const row of rows) {
		assert.equal(createHash("sha256").update(original).digest("hex"), row.sourceHash);
		const results = five(original, row.options);
		checkControl(results, row);
		if (row.actualGoal === "module") assert.equal(results[0].code, results[1].code);
		else inactiveScript++;
		nativeControl(row, original, results, run);
	}
	return { profiles: rows.length, maps: rows.length * 5, inactiveScript };
});
/** @returns {{ profiles: number, maps: number, mapRefusals: number }} reader, effect and policy controls */
module.exports.checkGuards = () => withNative((run) => {
	const rows = controls().filter((row) => row.id >= 8);
	let mapRefusals = 0;
	for (const row of rows) {
		assert(row.file !== null);
		const source = input(row.file), results = five(source, row.options);
		assert.equal(createHash("sha256").update(source).digest("hex"), row.sourceHash);
		checkControl(results, row);
		if (row.controlMaps !== null) mapRefusals++;
		if (row.native) nativeControl(row, source, results, run);
	}
	return { profiles: rows.length, maps: rows.length * 5, mapRefusals };
});
/** @param {() => Processor} factory an ordinary public owner @param {Options} options real controls @param {string} original unchanged source @returns {void} */
const recover = (factory, options, original) => {
	const processor = factory(), first = print(original, options, processor);
	assert.throws(() => print(input("typeof-invalid.txt"), options, processor), { name: "SyntaxError" });
	assert.deepStrictEqual(print(original, options, processor), first);
	const counter = input("typeof-counter.mjs");
	let entered = 0;
	/** @type {Options} */
	const throwing = { ...options, compress: false, mangle: { nthIdentifier: {
		get() { entered++; throw new Error("missing typeof callback failure"); }, reset() {}, consider() {}, sort() {}
	} } };
	assert.throws(() => print(counter, throwing, processor), { name: "Error", message: "missing typeof callback failure" });
	assert.equal(entered, 1);
	assert.deepStrictEqual(print(original, options, processor), first);
	let attempted = 0, gets = 0;
	/** @type {Options} */
	const nesting = { ...options, compress: false, mangle: { nthIdentifier: {
		get(index) {
			gets++;
			if (attempted === 0) { attempted++; print(original, options, factory()); }
			return "nestedName" + index;
		}, reset() {}, consider() {}, sort() {}
	} } };
	assert.throws(() => print(counter, nesting, processor), {
		name: "Error", message: "javascript syntax: process() is already running; a visitor cannot start another JavaScript walk"
	});
	assert.equal(attempted, 1);
	assert.equal(gets, 1);
	assert.deepStrictEqual(print(original, options, processor), first);
	assert.deepStrictEqual(print(original, options, factory()), first);
	const outer = print(counter, nesting, processor), fresh = print(counter, nesting, factory());
	assert(gets > 1);
	assert.equal(attempted, 1);
	assert.deepStrictEqual(outer, fresh);
	const at = outer.code.indexOf('"counter"'), offset = counter.indexOf('"counter"');
	assert(at >= 0 && offset >= 0);
	const before = counter.slice(0, offset);
	assert.deepStrictEqual(originalPositionFor(new TraceMap(outer.map), { line: 1, column: at }), {
		source: "missing-typeof.js", line: before.split("\n").length,
		column: offset - before.lastIndexOf("\n") - 1, name: null
	});
};
/** @param {string} original unchanged fixture @returns {{ mapped: boolean, parse: boolean, callback: boolean, nested: boolean, uncompressed: boolean }} exact public rejection and recovery */
module.exports.checkRecovery = (original) => {
	/** @type {Options} */
	const options = { mode: "minify", sourceType: "module", module: false, compress: {}, mangle: false };
	recover(create, options, original);
	recover(uncompressed, { ...options, compress: false }, original);
	return { mapped: true, parse: true, callback: true, nested: true, uncompressed: true };
};
