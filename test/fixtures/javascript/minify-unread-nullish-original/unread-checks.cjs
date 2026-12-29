"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const os = require("os");
const { createHash } = require("crypto");
const { execFileSync } = require("child_process");
const {
	TraceMap,
	decodedMappings,
	originalPositionFor
} = require("@jridgewell/trace-mapping");
const syntax = require("webpack").javascript.syntax;
/** @typedef {import("../../../../lib/javascript/syntax-parser").JavascriptProcessOptions & { mode: "minify" }} Options */
/** @typedef {import("../../../../lib/util/SourceProcessor").SourceMap} SourceMap */
/** @typedef {{ code: string, map: SourceMap }} Printed */
/** @typedef {{ id: number, name: string, file: string | null, actualGoal: "script" | "module", options: Options, sourceHash: string, control: string[], expectedFirst: string | null, inactive: boolean, comment: string | null }} Control */
/** @typedef {"null" | "zero" | "undefined" | "bigint" | "symbol" | "object" | "rhs-throw" | "other-throw"} Scenario */
/** @typedef {{ constructor: string, name: string, message: string, intrinsicTypeError: boolean, intrinsicReferenceError: boolean, customError: boolean }} Threw */
/** @typedef {{ timeline: string[][], lines: string[], calls: string[][], threw: Threw | null, goal: string, namespace: string[] | null, probe: { strict: boolean, arguments: boolean }, scriptA: null }} Observation */

/** @param {string} file a support input @returns {string} its exact contents */
const input = (file) => fs.readFileSync(path.join(__dirname, file), "utf8");
/** @returns {InstanceType<typeof syntax.SourceProcessor>} the public compressor */
const create = () =>
	new syntax.SourceProcessor()
		.use(syntax.compressionPlugin)
		.use(syntax.manglePlugin);
/** @param {SourceMap} map its full map @param {string} source the input @param {string} code the output @returns {void} */
const checkMap = (map, source, code) => {
	assert.deepStrictEqual(map.sourcesContent, [source]);
	const trace = new TraceMap(map),
		original = source.split("\n"),
		generated = code.split("\n");
	let count = 0;
	for (const [line, segments] of decodedMappings(trace).entries())
		for (const segment of segments) {
			assert(
				segment.length === 1 || segment.length === 4 || segment.length === 5
			);
			assert(
				line < generated.length &&
					segment[0] >= 0 &&
					segment[0] <= generated[line].length
			);
			if (segment.length === 4 || segment.length === 5) {
				assert.equal(segment[1], 0);
				const originalLine = segment[2],
					originalColumn = segment[3];
				assert(
					originalLine >= 0 &&
						originalLine < original.length &&
						originalColumn >= 0 &&
						originalColumn <= original[originalLine].length
				);
				if (segment.length === 5)
					assert(segment[4] >= 0 && segment[4] < trace.names.length);
			}
			count++;
		}
	assert(count > 0);
};
/** @param {string} source the source @param {Options} options its controls @param {InstanceType<typeof syntax.SourceProcessor>=} processor a reusable processor @returns {Printed} code and checked map */
const print = (source, options, processor = create()) => {
	const result = processor.process(source, {
		...options,
		source: "unread-nullish.js",
		content: source
	});
	checkMap(result.map, source, result.code);
	return result;
};
/** @param {string} source the source @param {Options} options its controls @returns {Printed[]} the five ordinary phases */
const five = (source, options) => {
	const first = print(source, options),
		next = print(first.code, { ...options, mangle: false });
	const plain = print(first.code, {
		...options,
		compress: false,
		mangle: false
	});
	const renamed = print(first.code, {
		...options,
		compress: false,
		mangle: true
	});
	return [
		first,
		next,
		plain,
		renamed,
		print(renamed.code, { ...options, compress: false, mangle: false })
	];
};
/** @param {Printed[]} results current phases @param {string[]} control qualified control phases @returns {void} */
const keepRelations = (results, control) => {
	for (const [a, b] of [
		[0, 1],
		[0, 2],
		[0, 3],
		[3, 4]
	])
		if (control[a] === control[b])
			assert.equal(results[a].code, results[b].code);
};
/** @returns {Control[]} the written qualified controls */
const controls = () => JSON.parse(input("unread-controls.json"));

/** @param {string} original the unchanged original fixture @returns {{ profiles: number, maps: number, inactiveScript: number }} goal and one-pass checks */
module.exports.checkOutputs = (original) => {
	const rows = controls().filter((row) => row.id < 12);
	let maps = 0,
		inactiveScript = 0;
	for (const row of rows) {
		const source = row.file === null ? original : input(row.file),
			results = five(source, row.options);
		assert.equal(
			createHash("sha256").update(source).digest("hex"),
			row.sourceHash
		);
		if (row.actualGoal === "script") {
			assert.deepStrictEqual(
				results.map((result) => result.code),
				row.control
			);
			inactiveScript++;
		} else {
			assert.equal(results[0].code, row.expectedFirst);
			assert.equal(results[1].code, results[0].code);
		}
		keepRelations(results, row.control);
		maps += results.length;
	}
	return { profiles: rows.length, maps, inactiveScript };
};
/** @param {string} original the unchanged original fixture @returns {{ profiles: number, maps: number }} untouched readers, scopes and policies */
module.exports.checkGuards = (original) => {
	const rows = controls().filter((row) => row.id >= 12);
	let maps = 0;
	for (const row of rows) {
		const source = row.file === null ? original : input(row.file),
			results = five(source, row.options);
		assert.equal(
			createHash("sha256").update(source).digest("hex"),
			row.sourceHash
		);
		assert.deepStrictEqual(
			results.map((result) => result.code),
			row.control
		);
		if (row.comment !== null) assert(results[0].code.includes(row.comment));
		maps += results.length;
	}
	return { profiles: rows.length, maps };
};

/** @template T @param {(run: (code: string, scenario: Scenario) => Observation) => T} check native checks @returns {T} their result */
const withNative = (check) => {
	const directory = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-unread-nullish-")
	);
	/** @type {Map<string, Observation>} */
	const cache = new Map();
	/** @param {string} code the exact Module @param {Scenario} scenario supplied external data @returns {Observation} complete authored observations */
	const run = (code, scenario) => {
		const key = scenario + "\0" + code,
			known = cache.get(key);
		if (known !== undefined) return known;
		const file = path.join(directory, cache.size + ".mjs");
		fs.writeFileSync(file, code);
		const args = process.versions.bun
			? ["--smol"]
			: process.versions.deno
				? [
						"run",
						"--allow-read",
						"--allow-write",
						"--allow-env",
						"--allow-sys",
						"--v8-flags=--max-old-space-size=128"
					]
				: ["--max-old-space-size=128"];
		if (
			!process.versions.bun &&
			!process.versions.deno &&
			Number(process.versions.node.split(".")[0]) < 13
		)
			args.push("--experimental-modules");
		args.push(
			path.join(__dirname, "unread-native.cjs"),
			file,
			"module",
			scenario
		);
		/** @type {{ inputHash: string, observation: Observation }} */
		const receipt = JSON.parse(
			execFileSync(process.execPath, args, {
				encoding: "utf8",
				timeout: 10000,
				env: { ...process.env, NODE_OPTIONS: "" }
			})
		);
		assert.equal(
			receipt.inputHash,
			createHash("sha256").update(code).digest("hex")
		);
		assert.equal(fs.readFileSync(file, "utf8"), code);
		assert.equal(receipt.observation.goal, "module");
		assert.deepStrictEqual(receipt.observation.probe, {
			strict: true,
			arguments: true
		});
		cache.set(key, receipt.observation);
		return receipt.observation;
	};
	try {
		return check(run);
	} finally {
		for (const file of fs.readdirSync(directory))
			fs.unlinkSync(path.join(directory, file));
		fs.rmdirSync(directory);
	}
};
/** @param {Observation} value the actual observation @param {Scenario} scenario supplied value @param {boolean} neighbors whether surrounding effects run @returns {void} */
const expectSource = (value, scenario, neighbors) => {
	/** @type {string[][]} */
	const timeline = [];
	/** @type {string[][]} */
	const calls = [];
	if (neighbors) {
		timeline.push(["log", "before"]);
		calls.push(["before"]);
	}
	timeline.push(["get", "_a"]);
	const throwing = scenario === "rhs-throw" || scenario === "other-throw";
	// Deno's Module loader also reads the authored error's message.
	const messageReads = process.versions.deno ? 3 : 1;
	if (scenario === "rhs-throw") {
		for (let i = 0; i < messageReads; i++) timeline.push(["message", "rhs"]);
	} else {
		if (
			scenario === "null" ||
			scenario === "undefined" ||
			scenario === "other-throw"
		)
			timeline.push(["get", "b"]);
		if (scenario === "other-throw") {
			for (let i = 0; i < messageReads; i++)
				timeline.push(["message", "other"]);
		} else if (neighbors) {
			timeline.push(["log", "after"]);
			calls.push(["after"]);
		}
	}
	assert.deepStrictEqual(value.timeline, timeline);
	assert.deepStrictEqual(value.calls, calls);
	assert.deepStrictEqual(
		value.lines,
		calls.map((row) => row.join(" "))
	);
	if (throwing)
		assert.deepStrictEqual(value.threw, {
			constructor: "Error",
			name: "Error",
			message: "authored " + (scenario === "rhs-throw" ? "rhs" : "other"),
			intrinsicTypeError: false,
			intrinsicReferenceError: false,
			customError: true
		});
	else assert.equal(value.threw, null);
	assert.deepStrictEqual(value.namespace, throwing ? null : []);
	assert.equal(value.scriptA, null);
};
/** @param {string} original the unchanged original fixture @returns {{ programs: number, scenarios: number, maps: number }} active actual-Module effects and custom messages */
module.exports.checkNative = (original) =>
	withNative((run) => {
		/** @type {Scenario[]} */
		const scenarios = [
			"null",
			"zero",
			"undefined",
			"bigint",
			"symbol",
			"object",
			"rhs-throw",
			"other-throw"
		];
		/** @type {Options} */
		const options = {
			mode: "minify",
			sourceType: "module",
			module: true,
			compress: {},
			mangle: true
		};
		let maps = 0,
			programs = 0;
		for (const source of [original, input("unread-neighbors.mjs")]) {
			const results = five(source, options);
			maps += results.length;
			for (const scenario of scenarios) {
				const expected = run(source, scenario);
				expectSource(expected, scenario, source !== original);
				for (const result of results)
					assert.deepStrictEqual(run(result.code, scenario), expected);
			}
			programs++;
		}
		return { programs, scenarios: scenarios.length, maps };
	});

/** @param {string} source the original fixture @returns {{ mapped: boolean, recovered: boolean, callback: boolean }} mapped reads and genuine public recovery */
module.exports.checkRecovery = (source) => {
	const processor = create();
	/** @type {Options} */
	const options = {
		mode: "minify",
		sourceType: "module",
		module: true,
		compress: {},
		mangle: true
	};
	const first = print(source, options, processor),
		at = first.code.indexOf("_a"),
		offset = source.indexOf("_a");
	assert(at >= 0 && offset >= 0);
	assert.deepStrictEqual(
		originalPositionFor(new TraceMap(first.map), { line: 1, column: at }),
		{ source: "unread-nullish.js", line: 1, column: offset, name: "_a" }
	);
	assert.throws(() => print(input("unread-invalid.txt"), options, processor), {
		name: "SyntaxError"
	});
	assert.deepStrictEqual(print(source, options, processor), first);
	let entered = 0;
	assert.throws(
		() =>
			print(
				input("unread-counter.mjs"),
				{
					...options,
					compress: false,
					mangle: {
						nthIdentifier: {
							get() {
								entered++;
								throw new Error("unread callback failure");
							},
							reset() {},
							consider() {},
							sort() {}
						}
					}
				},
				processor
			),
		{ name: "Error", message: "unread callback failure" }
	);
	assert.equal(entered, 1);
	assert.deepStrictEqual(print(source, options, processor), first);
	print(input("unread-capture.mjs"), options, processor);
	assert.deepStrictEqual(
		print(source, options, processor),
		print(source, options)
	);
	return { mapped: true, recovered: true, callback: true };
};
