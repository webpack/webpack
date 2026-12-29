"use strict";

const assert = require("assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { createHash } = require("crypto");
const { execFileSync } = require("child_process");
const acorn = require("acorn");
const {
	TraceMap,
	decodedMappings,
	originalPositionFor
} = require("@jridgewell/trace-mapping");
const syntax = require("webpack").javascript.syntax;

/** @typedef {import("../../../../lib/javascript/syntax-parser").JavascriptProcessOptions & { mode: "minify" }} Options */
/** @typedef {import("../../../../lib/util/SourceProcessor").SourceMap} SourceMap */
/** @typedef {{ code: string, map: SourceMap }} Printed */
/** @typedef {{ calls: string[][], lines: string[], threw: { name: string, message: string } | null, goal: string, namespace: string[] | null, probe: { strict: boolean, arguments: boolean } }} Observation */
/** @typedef {{ id: number, sourceHash: string, options: Options, sourceType: "script" | "module", control: string[] }} OriginalControl */
/** @typedef {OriginalControl & { name: string, file: string, unchanged: boolean, positiveNull: 0 | null, retainedComment: string | null }} Guard */

/** @param {string} file a support fixture @returns {string} its exact source */
const input = (file) => fs.readFileSync(path.join(__dirname, file), "utf8");
/** @returns {InstanceType<typeof syntax.SourceProcessor>} the public compressor */
const create = () =>
	new syntax.SourceProcessor()
		.use(syntax.compressionPlugin)
		.use(syntax.manglePlugin);
/** @param {SourceMap} map the full map @param {string} source the input @param {string} code the output @returns {void} */
const checkMap = (map, source, code) => {
	assert.deepStrictEqual(map.sourcesContent, [source]);
	const trace = new TraceMap(map),
		generated = code.split("\n"),
		original = source.split("\n");
	let count = 0;
	for (const [line, segments] of decodedMappings(trace).entries()) {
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
	}
	assert(count > 0);
};
/** @param {string} source the input @param {Options} options its controls @param {InstanceType<typeof syntax.SourceProcessor>=} processor a reusable processor @returns {Printed} code and checked map */
const print = (source, options, processor = create()) => {
	const result = processor.process(source, {
		...options,
		source: "nullable-call.js",
		content: source
	});
	checkMap(result.map, source, result.code);
	return result;
};
/** @param {string} source the input @param {Options} options its controls @returns {Printed[]} all five print phases */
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
	const renamePlain = print(renamed.code, {
		...options,
		compress: false,
		mangle: false
	});
	return [first, next, plain, renamed, renamePlain];
};
/** @param {Printed[]} results the five current phases @param {string[]} control the recorded control phases @returns {void} */
const keepRelations = (results, control) => {
	for (const [a, b] of [
		[0, 1],
		[0, 2],
		[0, 3],
		[3, 4]
	]) {
		if (control[a] === control[b])
			assert.equal(results[a].code, results[b].code);
	}
};
/** @param {string} code the current output @param {0 | 1} index its null argument @returns {void} */
const typedNull = (code, index) => {
	const program = acorn.parse(code, {
		ecmaVersion: "latest",
		sourceType: "module"
	});
	assert.equal(program.body.length, 1);
	const statement = program.body[0];
	if (
		statement.type !== "ExpressionStatement" ||
		statement.expression.type !== "CallExpression"
	)
		throw new Error("Expected the retained sink");
	const argument = statement.expression.arguments[index];
	if (argument.type !== "Literal")
		throw new Error("Expected a literal null argument");
	assert.equal(argument.value, null);
};
/** @template T @param {(run: (code: string, goal: "script" | "module") => Observation) => T} check the native checks @returns {T} their result */
const withNative = (check) => {
	const directory = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-nullable-call-")
	);
	/** @type {Map<string, Observation>} */
	const results = new Map();
	/** @param {string} code the program @param {"script" | "module"} goal its actual goal @returns {Observation} raw authored observations */
	const run = (code, goal) => {
		const key = `${goal}\0${code}`,
			known = results.get(key);
		if (known !== undefined) return known;
		const file = path.join(
			directory,
			`${results.size}.${goal === "module" ? "mjs" : "js"}`
		);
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
		args.push(path.join(__dirname, "nullable-native.cjs"), file, goal);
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
		assert.equal(receipt.observation.goal, goal);
		if (goal === "module")
			assert.deepStrictEqual(receipt.observation.probe, {
				strict: true,
				arguments: true
			});
		results.set(key, receipt.observation);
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

/** @param {string} source the unchanged original fixture @returns {{ profiles: number, maps: number }} actual goals, hints and name modes */
module.exports.checkOriginal = (source) =>
	withNative((run) => {
		/** @type {OriginalControl[]} */
		const controls = JSON.parse(input("nullable-original-controls.json"));
		let maps = 0;
		for (const row of controls) {
			assert.equal(
				createHash("sha256").update(source).digest("hex"),
				row.sourceHash
			);
			const results = five(source, row.options),
				expected = run(source, row.sourceType);
			assert.equal(expected.threw, null);
			if (row.sourceType === "module") {
				typedNull(results[0].code, 1);
				assert.equal(results[0].code, results[1].code);
			} else
				assert.deepStrictEqual(
					results.map((result) => result.code),
					row.control
				);
			keepRelations(results, row.control);
			for (const result of results) {
				assert.deepStrictEqual(run(result.code, row.sourceType), expected);
				maps++;
			}
		}
		return { profiles: controls.length, maps };
	});

/** @returns {{ profiles: number, maps: number, unchanged: number }} the bounded native, channel, option and comment guards */
module.exports.checkGuards = () =>
	withNative((run) => {
		/** @type {Guard[]} */
		const rows = JSON.parse(input("nullable-guards.json"));
		let maps = 0,
			unchanged = 0;
		for (const row of rows) {
			const source = input(row.file),
				results = five(source, row.options),
				expected = run(source, row.sourceType);
			assert.equal(
				createHash("sha256").update(source).digest("hex"),
				row.sourceHash
			);
			assert.equal(expected.threw, null);
			keepRelations(results, row.control);
			if (row.unchanged) {
				assert.deepStrictEqual(
					results.map((result) => result.code),
					row.control
				);
				unchanged++;
			}
			if (row.positiveNull !== null) {
				typedNull(results[0].code, row.positiveNull);
				assert.equal(results[0].code, results[1].code);
			}
			if (row.retainedComment !== null)
				assert(results[0].code.includes(row.retainedComment));
			for (const result of results) {
				assert.deepStrictEqual(run(result.code, row.sourceType), expected);
				maps++;
			}
		}
		return { profiles: rows.length, maps, unchanged };
	});

/** @returns {{ mapped: boolean, recovered: boolean }} full maps and ordinary parser recovery */
module.exports.checkRecovery = () => {
	const source = input("nullable-null-and-nonnull.mjs"),
		processor = create();
	/** @type {Options} */
	const options = {
		mode: "minify",
		sourceType: "module",
		module: false,
		compress: {},
		mangle: true
	};
	const first = print(source, options, processor),
		at = first.code.indexOf('"custom"'),
		offset = source.indexOf('"custom"');
	assert(at >= 0 && offset >= 0);
	const before = source.slice(0, offset);
	assert.deepStrictEqual(
		originalPositionFor(new TraceMap(first.map), { line: 1, column: at }),
		{
			source: "nullable-call.js",
			line: before.split("\n").length,
			column: offset - before.lastIndexOf("\n") - 1,
			name: null
		}
	);
	assert.throws(
		() => print(input("nullable-invalid.mjs"), options, processor),
		{ name: "SyntaxError" }
	);
	assert.deepStrictEqual(print(source, options, processor), first);
	print(input("nullable-native-null-regexp.mjs"), options, processor);
	assert.deepStrictEqual(
		print(source, options, processor),
		print(source, options)
	);
	return { mapped: true, recovered: true };
};
