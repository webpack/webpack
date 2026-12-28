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
/** @typedef {{id: number, name: string, file: string, sourceType: "script" | "module", options: Partial<Options>, label: string, unchanged: boolean, shared: "read-return" | null, requiresStable: boolean, sourceHash: string, alphaName: boolean, control: Phases}} Profile */
/** @typedef {{lines: string[], threw: {constructor: string, name: string, message: string} | null, goal: string, namespace: string[] | null, probe: {strict: boolean, arguments: boolean, commonjs: boolean, eventHandler: boolean}}} NativeReceipt */
/**
 * Compares the one written naming-only finding through its public binding graph.
 * Static properties, free globals, literals and control flow keep their exact shape.
 * @param {string} code the printed Module program
 * @returns {unknown} the position-free tree with binding identities
 */
function bindingTree(code) {
	const parsed = syntax.parser.parseProgram(code, 0, {
		sourceType: "module",
		scopes: true
	});
	const scopes = syntax.scopes.analyzeScope(parsed, true);
	const tree = syntax.parser.toEstreeObject(parsed);
	/** @type {Map<number, string>} */
	const bindings = new Map();
	let ordinal = 0;
	/**
	 * @param {import("../../../../lib/javascript/ScopeAnalyzer").Scope} scope the current public scope
	 * @returns {void}
	 */
	function collect(scope) {
		const variables = scope.variables
			.slice()
			.sort(
				(a, b) =>
					(a.identifiers[0]?.start ?? Infinity) -
					(b.identifiers[0]?.start ?? Infinity)
			);
		for (const variable of variables) {
			if (!variable.identifiers.length && !variable.references.length) continue;
			const name = `binding${ordinal++}`;
			for (const id of variable.identifiers) bindings.set(id.start, name);
			for (const reference of variable.references)
				bindings.set(reference.identifier.start, name);
		}
		for (const child of scope.childScopes) collect(child);
	}
	collect(scopes.globalScope);
	/**
	 * @param {unknown} value a parsed field
	 * @returns {unknown} its exact binding-preserving shape
	 */
	function shape(value) {
		if (value === null || typeof value !== "object")
			return typeof value === "bigint" ? `${value}n` : value;
		if (Array.isArray(value)) return value.map(shape);
		const result = /** @type {Record<string, unknown>} */ ({});
		for (const [key, field] of Object.entries(value)) {
			if (["start", "end", "loc", "range", "raw"].includes(key)) continue;
			result[key] =
				/** @type {{type?: string}} */ (value).type === "Identifier" &&
				key === "name" &&
				bindings.has(/** @type {{start: number}} */ (value).start)
					? bindings.get(/** @type {{start: number}} */ (value).start)
					: shape(field);
		}
		return result;
	}
	return shape(tree);
}

/**
 * Holds the exact original self-initializer's native effects and distinct physical reads.
 * @param {string} source the unmodified canonical fixture source
 * @returns {{profiles: number, actualScript: number, actualModule: number, actualCommonJS: number, actualEventHandler: number, maps: number, sharedIR: number, engineProfiles: number, alphaNameCases: number, recovered: boolean}} exercised checks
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
		throw new Error("the self initializer still needs compression");
	}
	const directory = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-self-initializer-")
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
									declaration = tree.field(1, Field.body, body),
									exit = tree.field(2, Field.body, body),
									declarator = tree.field(0, Field.declarations, declaration),
									read = tree.field(0, Field.init, declarator);
								assert.equal(profile.shared, "read-return");
								assert.equal(tree.type(exit), NodeType.ReturnStatement);
								tree.set(exit, "argument", read);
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

			if (profile.label === "beautify")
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
					if (profile.alphaName && left === "first" && right === "renamed") {
						assert.equal(profile.id, 11);
						assert.equal(
							profile.sourceHash,
							"25f4dfe9f26a900b6020cda1cc9c81f272b7ecc0bb45d6a0161a319637a9de93"
						);
						assert.equal(profile.name, "custom-error");
						assert.equal(profile.options.sourceType, "module");
						assert.equal(profile.options.mangle, true);
						assert.deepEqual(
							bindingTree(printed.first),
							bindingTree(printed.renamed),
							"the exact naming-only finding changed bindings or behavior"
						);
					} else {
						assert.equal(
							printed[left],
							printed[right],
							"a stable relation regressed"
						);
					}
				}
			}
			const written = execute(input, goal);
			for (const phase of phases) {
				const before = execute(profile.control[phase], goal),
					after = execute(printed[phase], goal);
				if (profile.file === "quoted-call.mjs") {
					assert.equal(
						profile.sourceHash,
						"3da942eda10937d092b5c1490144541c5b2dbfe1d2b115de73c9ba9dcbafb29b"
					);
					const original = certify(input, profile.sourceType),
						old = certify(profile.control[phase], profile.sourceType),
						fresh = certify(printed[phase], profile.sourceType);
					assert.deepEqual(old.catch, original.catch);
					assert.deepEqual(fresh.catch, original.catch);
					assert.equal(old.callability, fresh.callability);
					assert.equal(
						Boolean(old.argument.absent),
						Boolean(fresh.argument.absent)
					);
					if (!old.argument.absent) {
						assert.equal(old.argument.value, 2);
						assert.equal(fresh.argument.value, 2);
						assert(old.argument.pure && fresh.argument.pure);
					}
					// This exact structural witness has no custom Error/message hooks.
					// Keep the raw receipts; the engine's own wording is read as its kind.
					for (const item of [written.out, before.out, after.out]) {
						assert.equal(item.lines.length, 1);
						assert(item.lines[0].startsWith("caught TypeError "));
						assert.equal(item.threw, null);
						assert(
							!input.includes(item.lines[0].slice("caught TypeError ".length))
						);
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
					assert(
						gzipSync(printed[phase], { level: 9 }).length <=
							gzipSync(profile.control[phase], { level: 9 }).length,
						"a phase grew under canonical Node gzip9"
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
			value = A.field(2, Field.arguments, call);
		assert.equal(A.type(value), NodeType.Literal);
		assert.equal(A.value(value), 2);
		const position = originalPositionFor(new TraceMap(mapped.map), {
			line: 1,
			column: A.start(value)
		});
		const offset =
				source.indexOf(
					"return value;",
					source.indexOf("function writtenFirst")
				) + "return ".length,
			prefix = source.slice(0, offset);
		assert.deepEqual(position, {
			source: "index.js",
			line: prefix.split("\n").length,
			column: offset - prefix.lastIndexOf("\n") - 1,
			name: null
		});
		let failedCounter = false;
		try {
			processor.process(source, {
				...canonical,
				mangle: {
					nthIdentifier: {
						get() {
							throw new Error("self initializer counter failure");
						},
						reset() {},
						sort() {},
						consider() {}
					}
				}
			});
		} catch (error) {
			failedCounter =
				error instanceof Error &&
				error.message === "self initializer counter failure";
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
		processor.process(source, {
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
						return `self${index}`;
					},
					reset() {},
					sort() {},
					consider() {}
				}
			}
		});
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
			engineProfiles: profiles.filter(
				(profile) => profile.file === "quoted-call.mjs"
			).length,
			alphaNameCases: profiles.filter((profile) => profile.alphaName).length,
			recovered: true
		};
	} finally {
		fs.rmSync(directory, { recursive: true, force: true });
	}
};
