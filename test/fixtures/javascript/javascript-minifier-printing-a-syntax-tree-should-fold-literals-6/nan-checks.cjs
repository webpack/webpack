"use strict";

const assert = require("assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const { createHash } = require("crypto");
const { TraceMap, decodedMappings } = require("@jridgewell/trace-mapping");
const syntax = require("webpack").javascript.syntax;

/** @typedef {import("../../../../lib/javascript/syntax-parser").JavascriptProcessOptions & { mode: "minify" }} Options */
/** @typedef {Omit<Options, "mode">} GivenOptions */
/** @typedef {import("../../../../lib/util/SourceProcessor").SourceMap} SourceMap */
/** @typedef {{ code: string, map: SourceMap }} Printed */
/** @typedef {null | string | boolean | number | Data[] | { [key: string]: Data }} Data */
/** @typedef {{ calls: string[][], value: Data, error: { name: string, message: string } | null, goal: string, namespace: string[] | null, probe: { strict: boolean, arguments: boolean } }} Observation */
/** @typedef {{ name: string, source?: string, fixture?: string, goal: "script" | "module", options: GivenOptions, expected: { calls: string[][], value: Data, errorName: string | null, errorMessage?: string } }} Profile */

/** @param {string} name a fixture file @returns {string} its exact contents */
const input = (name) => fs.readFileSync(path.join(__dirname, name), "utf8");
/** @type {Profile[]} */
const profiles = JSON.parse(input("nan-profiles.json"));
/** @param {Profile} profile a native scenario @returns {string} its written source */
const sourceOf = (profile) => {
	const source = profile.fixture ? input(profile.fixture) : profile.source;
	if (source === undefined) throw new Error("Missing NaN array source");
	return source;
};
/** @returns {InstanceType<typeof syntax.SourceProcessor>} the public processor */
const create = () =>
	new syntax.SourceProcessor()
		.use(syntax.compressionPlugin)
		.use(syntax.manglePlugin);
/** @param {string} source the input @param {Options} options its options @param {InstanceType<typeof syntax.SourceProcessor>=} processor a reusable processor @returns {Printed} its output and complete map */
const print = (source, options, processor = create()) => {
	const result = processor.process(source, {
		...options,
		source: "nan-array.js",
		content: source
	});
	assert.equal(result.map.version, 3);
	assert.deepStrictEqual(result.map.sources, ["nan-array.js"]);
	assert.deepStrictEqual(result.map.sourcesContent, [source]);
	const trace = new TraceMap(result.map),
		original = source.split("\n"),
		generated = result.code.split("\n");
	for (const [line, segments] of decodedMappings(trace).entries()) {
		let previous = -1;
		for (const segment of segments) {
			assert(
				segment.length === 1 || segment.length === 4 || segment.length === 5
			);
			assert(
				line < generated.length &&
					segment[0] >= previous &&
					segment[0] <= generated[line].length
			);
			previous = segment[0];
			if (segment.length === 4 || segment.length === 5) {
				assert.equal(segment[1], 0);
				assert(
					segment[2] >= 0 &&
						segment[2] < original.length &&
						segment[3] >= 0 &&
						segment[3] <= original[segment[2]].length
				);
				if (segment.length === 5)
					assert(segment[4] >= 0 && segment[4] < trace.names.length);
			}
		}
	}
	return result;
};
/** @param {string} source the input @param {GivenOptions} options its options @returns {Printed[]} all five ordinary phases */
const five = (source, options) => {
	const first = print(source, { mode: "minify", ...options });
	const next = print(first.code, { mode: "minify", ...options, mangle: false });
	const plain = print(first.code, {
		mode: "minify",
		...options,
		compress: false,
		mangle: false
	});
	const renamed = print(first.code, {
		mode: "minify",
		...options,
		compress: false,
		mangle: true
	});
	const renamePlain = print(renamed.code, {
		mode: "minify",
		...options,
		compress: false,
		mangle: false
	});
	return [first, next, plain, renamed, renamePlain];
};
/** @template T @param {(run: (source: string, goal: "script" | "module") => Observation) => T} check the native checks @returns {T} their result */
const withNative = (check) => {
	const directory = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-nan-array-")
	);
	/** @type {Map<string, Observation>} */
	const results = new Map();
	/** @param {string} source the exact program @param {"script" | "module"} goal its execution goal @returns {Observation} all raw observations */
	const run = (source, goal) => {
		const key = `${goal}\0${source}`,
			known = results.get(key);
		if (known !== undefined) return known;
		const file = path.join(
			directory,
			`${results.size}.${goal === "module" ? "mjs" : "js"}`
		);
		fs.writeFileSync(file, source);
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
		args.push(path.join(__dirname, "nan-native.cjs"), file, goal);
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
			createHash("sha256").update(source).digest("hex")
		);
		assert.equal(fs.readFileSync(file, "utf8"), source);
		const observation = receipt.observation;
		assert.equal(observation.goal, goal);
		assert.deepStrictEqual(observation.probe, {
			strict: goal === "module",
			arguments: goal === "module"
		});
		assert.deepStrictEqual(
			observation.namespace,
			goal === "module" && observation.error === null ? [] : null
		);
		results.set(key, observation);
		return observation;
	};
	try {
		return check(run);
	} finally {
		for (const file of fs.readdirSync(directory))
			fs.unlinkSync(path.join(directory, file));
		fs.rmdirSync(directory);
	}
};
/** @param {Profile} profile a scenario @param {Observation} observation its independent native result @returns {void} */
const checkSource = (profile, observation) => {
	assert.deepStrictEqual(observation.calls, profile.expected.calls);
	assert.deepStrictEqual(observation.value, profile.expected.value);
	assert.equal(
		observation.error === null ? null : observation.error.name,
		profile.expected.errorName
	);
	if (profile.expected.errorMessage !== undefined) {
		assert(observation.error !== null);
		assert.equal(observation.error.message, profile.expected.errorMessage);
	}
};
/** @param {string} source the original fixture @returns {{ profiles: number, maps: number }} its goal and stability checks */
module.exports.checkOriginal = (source) =>
	withNative((run) => {
		assert.equal(source, input("index.js"));
		let count = 0,
			maps = 0;
		for (const profile of profiles.filter((row) => row.fixture !== undefined)) {
			const expected = run(source, profile.goal),
				printed = five(source, profile.options);
			checkSource(profile, expected);
			assert.equal(printed[0].code, printed[1].code);
			assert.equal(printed[0].code, printed[2].code);
			assert.equal(printed[0].code, printed[3].code);
			assert.equal(printed[3].code, printed[4].code);
			for (const result of printed) {
				assert.deepStrictEqual(run(result.code, profile.goal), expected);
				maps++;
			}
			count++;
		}
		return { profiles: count, maps };
	});
/** @returns {{ profiles: number, maps: number }} native effects, errors, shadows and option checks */
module.exports.checkGuards = () =>
	withNative((run) => {
		let count = 0,
			maps = 0;
		for (const profile of profiles.filter((row) => row.fixture === undefined)) {
			const source = sourceOf(profile),
				expected = run(source, profile.goal),
				printed = five(source, profile.options);
			checkSource(profile, expected);
			if (profile.name.startsWith("ie8-"))
				assert(!printed[0].code.includes("NaN"));
			for (const result of printed) {
				assert.deepStrictEqual(run(result.code, profile.goal), expected);
				maps++;
			}
			count++;
		}
		return { profiles: count, maps };
	});
/** @param {string} source the original fixture @returns {{ recovered: boolean, mapped: boolean }} normal processor recovery */
module.exports.checkRecovery = (source) => {
	const processor = create(),
		options = { ...profiles[0].options, mode: /** @type {const} */ ("minify") };
	const first = print(source, options, processor);
	assert.throws(() => print(input("nan-invalid.txt"), options, processor), {
		name: "SyntaxError"
	});
	for (const name of ["shadowed-nan-module", "with-nan-shadow"]) {
		const profile = profiles.find((row) => row.name === name);
		assert(profile !== undefined);
		print(sourceOf(profile), { mode: "minify", ...profile.options }, processor);
	}
	assert.deepStrictEqual(print(source, options, processor), first);
	assert.deepStrictEqual(
		print(source, options, processor),
		print(source, options)
	);
	return { recovered: true, mapped: true };
};
