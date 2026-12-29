"use strict";

const assert = require("assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { createHash } = require("crypto");
const { execFileSync } = require("child_process");
const {
	TraceMap,
	decodedMappings,
	originalPositionFor
} = require("@jridgewell/trace-mapping");
const syntax = require("webpack").javascript.syntax;
const { Field, Flag, NodeType } = syntax.parser;

/** @typedef {import("../../../../lib/javascript/syntax-parser").JavascriptProcessOptions & { mode: "minify" }} Options */
/** @typedef {import("../../../../lib/javascript/syntax-printer").ParsedTree} ParsedTree */
/** @typedef {import("../../../../lib/util/SourceProcessor").SourceMap} SourceMap */
/** @typedef {{ code: string, map: SourceMap }} Printed */
/** @typedef {{ calls: string[][], lines: string[], threw: { name: string, message: string } | null, goal: string, namespace: string[] | null, probe: { strict: boolean, arguments: boolean } }} Observation */

/** @param {string} name a written support source @returns {string} its exact contents */
const input = (name) => fs.readFileSync(path.join(__dirname, name), "utf8");
/** @param {((parsed: ParsedTree) => void)=} edit an optional original-tree edit @param {boolean=} serialize whether to serialize without compression @returns {InstanceType<typeof syntax.SourceProcessor>} the public processor */
const create = (edit, serialize = false) => {
	const processor = new syntax.SourceProcessor();
	if (edit) processor.use({ option: "compress", stage: -1, apply: edit });
	if (!serialize)
		processor.use(syntax.compressionPlugin).use(syntax.manglePlugin);
	return processor;
};
/** @param {SourceMap} map the complete map @param {string} source its exact input @param {string} code its exact output @returns {void} */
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
/** @param {string} source the input @param {Options} options its options @param {InstanceType<typeof syntax.SourceProcessor>=} processor its reusable processor @returns {Printed} code and validated map */
const print = (source, options, processor = create()) => {
	const result = processor.process(source, {
		...options,
		source: "numeric-method.js",
		content: source
	});
	checkMap(result.map, source, result.code);
	return result;
};
/** @param {string} source the input @param {Options} options its options @param {((parsed: ParsedTree) => void)=} edit a first-print public edit @returns {Printed[]} the five ordinary print phases */
const five = (source, options, edit) => {
	const first = print(source, options, create(edit));
	const next = print(first.code, { ...options, mangle: false });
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
/** @template T @param {(run: (code: string, goal: "script" | "module") => Observation) => T} check the native checks @returns {T} their result */
const withNative = (check) => {
	const directory = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-numeric-method-")
	);
	/** @type {Map<string, Observation>} */
	const results = new Map();
	/** @param {string} code the exact program @param {"script" | "module"} goal its actual execution goal @returns {Observation} all raw observations */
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
		args.push(path.join(__dirname, "numeric-native.cjs"), file, goal);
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
		if (goal === "module") {
			assert.deepStrictEqual(receipt.observation.probe, {
				strict: true,
				arguments: true
			});
			assert.deepStrictEqual(receipt.observation.namespace, []);
		}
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

/** @returns {{ goals: string[], maps: number, editedTrees: number }} the shared-owner regression */
module.exports.checkSharedFunction = () =>
	withNative((run) => {
		const source = input("numeric-constructor.mjs");
		let editedTrees = 0,
			maps = 0;
		/** @param {ParsedTree} parsed the public original IR @returns {void} */
		const share = (parsed) => {
			const tree = parsed.tree,
				program = parsed.program;
			const make = tree.field(0, Field.body, program),
				declaration = tree.field(1, Field.body, program);
			assert.equal(tree.type(make), NodeType.FunctionDeclaration);
			assert.equal(tree.type(declaration), NodeType.VariableDeclaration);
			const body = tree.field(0, Field.body, make),
				exit = tree.field(0, Field.body, body);
			const object = tree.field(0, Field.argument, exit),
				property = tree.field(0, Field.properties, object);
			const fn = tree.field(0, Field.value, property),
				declarator = tree.field(0, Field.declarations, declaration);
			const other = tree.field(0, Field.init, declarator);
			assert.equal(tree.type(object), NodeType.ObjectExpression);
			assert.equal(tree.type(fn), NodeType.FunctionExpression);
			assert.equal(tree.type(other), NodeType.FunctionExpression);
			assert.equal(tree.flag(Flag.method, property), true);
			assert.equal(tree.fieldCount(Field.params, fn), 2);
			assert.notEqual(fn, other);
			tree.set(declarator, "init", fn);
			assert.equal(
				tree.field(0, Field.value, property),
				tree.field(0, Field.init, declarator)
			);
			editedTrees++;
		};
		for (const sourceType of /** @type {const} */ (["script", "module"])) {
			/** @type {Options} */
			const options = {
				mode: "minify",
				sourceType,
				module: false,
				compress: {},
				mangle: false
			};
			// Establish the edited IR's valid uncompressed oracle before compressing it.
			const oracle = print(source, options, create(share, true));
			maps++;
			assert(oracle.code.includes("constructable=function("));
			const expected = run(oracle.code, sourceType);
			assert.equal(expected.threw, null);
			assert.deepStrictEqual(expected.calls, [["3", "true"]]);
			for (const result of five(source, options, share)) {
				assert.deepStrictEqual(run(result.code, sourceType), expected);
				maps++;
			}
		}
		return { goals: ["script", "module"], maps, editedTrees };
	});

/** @returns {{ profiles: number, maps: number, refusals: number }} the bounded native and policy guards */
module.exports.checkGuards = () =>
	withNative((run) => {
		const files = [
			"numeric-actual-order.mjs",
			"numeric-custom-throw.mjs",
			"numeric-this.mjs",
			"numeric-arguments.mjs",
			"numeric-coercion.mjs",
			"numeric-getter.mjs"
		];
		let profiles = 0,
			maps = 0,
			refusals = 0;
		for (const sourceType of /** @type {const} */ (["script", "module"])) {
			for (const file of files) {
				const source = input(file),
					expected = run(source, sourceType);
				for (const result of five(source, {
					mode: "minify",
					sourceType,
					module: false,
					compress: {},
					mangle: true
				})) {
					assert.deepStrictEqual(run(result.code, sourceType), expected);
					maps++;
				}
				profiles++;
			}
		}
		const source = input("numeric-values.mjs"),
			expected = run(source, "module");
		for (const compress of [
			{ arrows: false },
			{ inline: false },
			{ evaluate: false },
			{ properties: false }
		]) {
			const printed = five(source, {
				mode: "minify",
				sourceType: "module",
				module: false,
				compress,
				mangle: false
			});
			assert(
				printed[0].code.includes(".value("),
				"the disabled owner must retain its method call"
			);
			for (const result of printed) {
				assert.deepStrictEqual(run(result.code, "module"), expected);
				maps++;
			}
			refusals++;
		}
		const commented = input("numeric-comment.mjs"),
			printed = five(commented, {
				mode: "minify",
				sourceType: "module",
				module: false,
				compress: {},
				mangle: false
			});
		assert(printed[0].code.includes("held body"));
		assert(printed[0].code.includes(".value("));
		for (const result of printed) {
			assert.deepStrictEqual(
				run(result.code, "module"),
				run(commented, "module")
			);
			maps++;
		}
		refusals++;
		return { profiles, maps, refusals };
	});

/** @returns {{ mapped: boolean, recovered: boolean }} the map and normal lifecycle checks */
module.exports.checkReuse = () => {
	const source = input("numeric-values.mjs"),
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
		at = first.code.indexOf('"custom"');
	assert(at >= 0);
	const offset = source.indexOf('"custom"'),
		before = source.slice(0, offset);
	assert.deepStrictEqual(
		originalPositionFor(new TraceMap(first.map), { line: 1, column: at }),
		{
			source: "numeric-method.js",
			line: before.split("\n").length,
			column: offset - before.lastIndexOf("\n") - 1,
			name: null
		}
	);
	assert.throws(() => print(input("numeric-invalid.mjs"), options, processor), {
		name: "SyntaxError"
	});
	assert.deepStrictEqual(print(source, options, processor), first);
	print(input("numeric-actual-order.mjs"), options, processor);
	assert.deepStrictEqual(
		print(source, options, processor),
		print(source, options)
	);
	return { mapped: true, recovered: true };
};
