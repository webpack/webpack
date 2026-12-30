"use strict";
const fs = require("fs");
const path = require("path");
const os = require("os");
const assert = require("assert");
const { execFileSync } = require("child_process");
const { createHash } = require("crypto");
const { gzipSync } = require("zlib");
const certify = require("./engine-certificate.cjs");
const {
	TraceMap,
	decodedMappings,
	originalPositionFor
} = require("@jridgewell/trace-mapping");
const syntax = require("webpack").javascript.syntax;
/** @typedef {import("../../../../lib/javascript/syntax-parser").JavascriptProcessOptions & {mode: "minify" | "beautify"}} Options */
/** @typedef {{first: string, next: string, plain: string, renamed: string, renamePlain: string}} Phases */
/** @typedef {{id: number, name: string, file: string, sourceType: "script" | "module" | "commonjs" | "event-handler", options: Partial<Options>, label: string, unchanged: boolean, shared: "literal-actual-rhs" | null, requiresStable: boolean, sourceHash: string, engineKind: "function" | "class" | null, control: Phases}} Profile */
/** @typedef {{lines: string[], threw: {constructor: string, name: string, message: string} | null, goal: string, namespace: string[] | null, probe: {strict: boolean, arguments: boolean, commonjs: boolean, eventHandler: boolean}}} NativeReceipt */
/**
 * Keeps delete-assignment effects, native kinds and current flow ownership exact.
 * @param {string} source the unmodified canonical fixture source
 * @returns {{profiles: number, actualScript: number, actualModule: number, actualCommonJS: number, actualEventHandler: number, maps: number, sharedIR: number, engineProfiles: number, recovered: boolean}} exercised checks
 */
module.exports.check = (source) => {
	const phases = /** @type {const} */ ([
		"first",
		"next",
		"plain",
		"renamed",
		"renamePlain"
	]);
	/** @type {Profile[]} */
	const profiles = JSON.parse(
		fs.readFileSync(path.join(__dirname, "profiles.json"), "utf8")
	);
	/** @returns {import("../../../../lib/javascript/JavascriptSourceProcessor")} a fresh configured processor */
	const create = () =>
		new syntax.SourceProcessor()
			.use(syntax.compressionPlugin)
			.use(syntax.manglePlugin);
	const processor = create();
	/** @type {Options} */
	const canonical = {
		mode: "minify",
		sourceType: "module",
		module: true,
		compress: {},
		mangle: true
	};
	const first = processor.process(source, canonical).code;
	if (
		processor.process(first, { ...canonical, mangle: false }).code !== first
	) {
		throw new Error("the delete assignment still needs compression");
	}
	const directory = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-delete-assignment-")
	);
	/** @type {Map<string, {raw: string, out: NativeReceipt}>} */
	const native = new Map();
	const host = process.versions.bun ? "bun" : "node";
	/**
	 * Executes written source or an actual phase, without wrapping its compiled input.
	 * @param {string} code the source or phase
	 * @param {string} goal its actual native grammar
	 * @returns {{raw: string, out: NativeReceipt}} its unnormalized receipt
	 */
	const execute = (code, goal) => {
		const key = `${goal}\0${code}`;
		const old = native.get(key);
		if (old !== undefined) return old;
		const file = path.join(
			directory,
			`${native.size}.${goal === "module" ? "mjs" : goal === "commonjs" ? "cjs" : "js"}`
		);
		fs.writeFileSync(file, code);
		const args =
			host === "bun"
				? ["--smol", path.join(__dirname, "native.cjs"), file, goal]
				: [
						"--max-old-space-size=96",
						"--max-semi-space-size=2",
						path.join(__dirname, "native.cjs"),
						file,
						goal
					];
		const raw = execFileSync(process.execPath, args, {
			encoding: "utf8",
			timeout: 5000
		});
		/** @type {NativeReceipt} */
		const out = JSON.parse(raw);
		assert.equal(out.goal, goal);
		if (goal === "module") {
			assert(
				out.probe.strict && out.probe.arguments,
				"the guard did not run as ESM"
			);
			assert(
				out.threw !== null || Array.isArray(out.namespace),
				"the ESM namespace is missing"
			);
		}
		if (goal === "commonjs")
			assert(out.probe.commonjs, "the guard did not run in CommonJS");
		if (goal === "event-handler")
			assert(out.probe.eventHandler, "the guard did not run as a FunctionBody");
		const result = { raw, out };
		native.set(key, result);
		return result;
	};
	let actualScript = 0,
		actualModule = 0,
		actualCommonJS = 0,
		actualEventHandler = 0,
		maps = 0,
		sharedIR = 0;
	try {
		for (const profile of profiles) {
			const input = fs.readFileSync(path.join(__dirname, profile.file), "utf8");
			assert.equal(
				createHash("sha256").update(input).digest("hex"),
				profile.sourceHash,
				"written guard source changed"
			);
			const goal =
				profile.options.sourceType === "commonjs" ||
				profile.options.sourceType === "event-handler"
					? profile.options.sourceType
					: profile.sourceType;
			/** @type {Phases} */
			const printed = {
				first: "",
				next: "",
				plain: "",
				renamed: "",
				renamePlain: ""
			};
			let edits = 0;
			for (const phase of phases) {
				const text =
					phase === "first"
						? input
						: phase === "renamePlain"
							? printed.renamed
							: printed.first;
				/** @type {Options} */
				const options = { mode: "minify", ...profile.options };
				if (phase === "next" || phase === "plain" || phase === "renamePlain")
					options.mangle = false;
				if (phase === "plain" || phase === "renamed" || phase === "renamePlain")
					options.compress = false;
				let current = processor;
				if (profile.shared && phase === "first") {
					current = new syntax.SourceProcessor()
						.use({
							option: /** @type {const} */ ("compress"),
							stage: -1,
							/** @param {import("../../../../lib/javascript/syntax-printer").ParsedTree} parsed the actual public tree */
							apply(parsed) {
								const { tree, program } = parsed,
									{ Field, NodeType } = syntax.parser;
								const fn = tree.field(0, Field.body, program);
								assert.equal(tree.type(fn), NodeType.FunctionDeclaration);
								const body = tree.field(0, Field.body, fn),
									test = tree.field(
										0,
										Field.test,
										tree.field(0, Field.body, body)
									),
									raw = tree.field(0, Field.argument, test),
									operand =
										tree.type(raw) === NodeType.ParenthesizedExpression
											? tree.field(0, Field.expression, raw)
											: raw,
									param = tree.field(0, Field.params, fn),
									left = tree.field(0, Field.left, operand),
									sink = tree.field(
										0,
										Field.expression,
										tree.field(1, Field.body, body)
									),
									read = tree.field(0, Field.arguments, sink),
									invoked = tree.field(
										0,
										Field.expression,
										tree.field(1, Field.body, program)
									),
									actual = tree.field(0, Field.arguments, invoked);
								assert.equal(profile.shared, "literal-actual-rhs");
								assert.equal(tree.type(operand), NodeType.AssignmentExpression);
								assert.equal(tree.type(actual), NodeType.Literal);
								assert.equal(tree.value(actual), 1);
								assert.equal(new Set([param, left, read]).size, 3);
								tree.set(operand, "right", actual);
								assert.equal(tree.field(0, Field.right, operand), actual);
								edits++;
							}
						})
						.use(syntax.compressionPlugin)
						.use(syntax.manglePlugin);
				}
				const result = current.process(text, {
					...options,
					source: `${profile.file}-${phase}.js`,
					content: text
				});
				printed[phase] = result.code;
				const original = text.split("\n"),
					generated = result.code.split("\n");
				assert.equal(
					/** @type {string[]} */ (result.map.sourcesContent)[0],
					text
				);
				const trace = new TraceMap(result.map);
				for (const [line, segments] of decodedMappings(trace).entries())
					for (const segment of segments) {
						assert(
							line < generated.length &&
								segment[0] >= 0 &&
								segment[0] <= generated[line].length,
							"invalid generated mapping"
						);
						if (segment.length === 1) continue;
						assert.equal(segment[1], 0);
						assert(
							segment[2] >= 0 &&
								segment[2] < original.length &&
								segment[3] >= 0 &&
								segment[3] <= original[segment[2]].length,
							"invalid original mapping"
						);
						if (segment.length > 4)
							assert(
								/** @type {number} */ (segment[4]) >= 0 &&
									/** @type {number} */ (segment[4]) < trace.names.length,
								"invalid mapping name"
							);
					}
				maps++;
			}
			if (profile.shared) {
				assert.equal(edits, 1, "the shared public edge was not exercised");
				sharedIR++;
			}
			if (profile.unchanged)
				assert.deepEqual(
					printed,
					profile.control,
					"a retained owner changed bytes"
				);
			if (profile.requiresStable)
				assert.equal(
					printed.first,
					printed.next,
					"the qualified owner still needs compression"
				);

			if (profile.label === "actual-beautify-mode")
				assert(
					printed.first.includes("\n"),
					"beautify was not actually enabled"
				);
			for (const [left, right] of /** @type {const} */ ([
				["first", "next"],
				["first", "plain"],
				["first", "renamed"],
				["renamed", "renamePlain"]
			])) {
				if (profile.control[left] === profile.control[right]) {
					assert.equal(
						printed[left],
						printed[right],
						"a stable relation regressed"
					);
				}
			}
			const written = execute(input, goal);
			for (const phase of phases) {
				const before = execute(profile.control[phase], goal),
					after = execute(printed[phase], goal);
				if (profile.engineKind) {
					const original = certify(
							input,
							/** @type {"script" | "module"} */ (profile.sourceType),
							profile.engineKind
						),
						old = certify(
							profile.control[phase],
							/** @type {"script" | "module"} */ (profile.sourceType),
							profile.engineKind
						),
						fresh = certify(
							printed[phase],
							/** @type {"script" | "module"} */ (profile.sourceType),
							profile.engineKind
						);
					assert.deepEqual(old, original);
					assert.deepEqual(fresh, original);
					// These exact positively certified carriers read an engine's own error
					// as its kind (relation7); raw receipts are never normalized.
					for (const item of [written.out, before.out, after.out]) {
						assert.equal(item.lines.length, 2);
						assert.equal(item.lines[0], "2");
						assert(item.lines[1].startsWith(`${original.prefix} TypeError `));
						assert.equal(item.threw, null);
					}
					for (const key of /** @type {const} */ ([
						"threw",
						"goal",
						"namespace",
						"probe"
					])) {
						assert.deepEqual(before.out[key], after.out[key]);
						assert.deepEqual(written.out[key], after.out[key]);
					}
				} else {
					assert.equal(
						after.raw,
						before.raw,
						"ordinary or custom authored output changed"
					);
					assert.equal(after.raw, written.raw, "source behavior changed");
				}
				if (!process.versions.bun) {
					const before = gzipSync(profile.control[phase], { level: 9 }).length;
					const after = gzipSync(printed[phase], { level: 9 }).length;
					assert(
						after <= before,
						`${profile.id} (${profile.name}) ${phase} grew under canonical Node gzip9: ${before} -> ${after}`
					);
				}
			}
			if (goal === "script") actualScript++;
			else if (goal === "module") actualModule++;
			else if (goal === "commonjs") actualCommonJS++;
			else actualEventHandler++;
		}
		const mapped = processor.process(source, {
			...canonical,
			source: "index.js",
			content: source
		});
		const { A, Field, NodeType } = syntax.parser;
		const program = syntax.parser.parseProgram(mapped.code, 0, {
			sourceType: "module"
		});
		if (typeof program !== "number")
			throw new Error("the public parser did not return its numeric tree");
		const statement = A.field(0, Field.body, program),
			call = A.field(0, Field.expression, statement),
			value = A.field(0, Field.arguments, call);
		assert.equal(A.type(value), NodeType.Literal);
		assert.equal(A.value(value), 2);
		const position = originalPositionFor(new TraceMap(mapped.map), {
			line: 1,
			column: A.start(value)
		});
		const offset = source.indexOf("console.log(a)") + "console.log(".length,
			prefix = source.slice(0, offset);
		assert.deepEqual(position, {
			source: "index.js",
			line: prefix.split("\n").length,
			column: offset - prefix.lastIndexOf("\n") - 1,
			name: null
		});
		let failedCounter = false;
		try {
			processor.process(
				fs.readFileSync(path.join(__dirname, "unknown-rhs.mjs"), "utf8"),
				{
					...canonical,
					mangle: {
						nthIdentifier: {
							get() {
								throw new Error("delete assignment counter failure");
							},
							reset() {},
							sort() {},
							consider() {}
						}
					}
				}
			);
		} catch (error) {
			failedCounter =
				error instanceof Error &&
				error.message === "delete assignment counter failure";
		}
		assert(failedCounter, "the natural name-counter failure was not reached");
		assert.equal(
			processor.process(source, canonical).code,
			first,
			"state survived the failed counter"
		);
		let failedParse = false;
		try {
			processor.process(
				fs.readFileSync(path.join(__dirname, "invalid.mjs"), "utf8"),
				canonical
			);
		} catch (error) {
			failedParse = error instanceof Error && error.name === "SyntaxError";
		}
		assert(failedParse, "the parse failure was not reached");
		assert.equal(
			processor.process(source, canonical).code,
			first,
			"state survived the failed parse"
		);
		let nestedAttempted = false,
			nestedRefused = false;
		const nested = create();
		processor.process(
			fs.readFileSync(path.join(__dirname, "quoted-sibling.mjs"), "utf8"),
			{
				...canonical,
				mangle: {
					nthIdentifier: {
						/** @param {number} index the name ordinal */
						get(index) {
							if (!nestedAttempted) {
								nestedAttempted = true;
								try {
									nested.process(source, canonical);
								} catch (error) {
									nestedRefused =
										error instanceof Error &&
										/already running/.test(error.message);
								}
							}
							return `local${index}`;
						},
						reset() {},
						sort() {},
						consider() {}
					}
				}
			}
		);
		assert(
			nestedAttempted && nestedRefused,
			"an active nested print was not refused"
		);
		assert.equal(
			processor.process(source, canonical).code,
			first,
			"state survived the active nested print"
		);
		return {
			profiles: profiles.length,
			actualScript,
			actualModule,
			actualCommonJS,
			actualEventHandler,
			maps,
			sharedIR,
			engineProfiles: profiles.filter((profile) => profile.engineKind !== null)
				.length,
			recovered: true
		};
	} finally {
		fs.rmSync(directory, { recursive: true, force: true });
	}
};
