"use strict";
const fs = require("fs");
const path = require("path");
const os = require("os");
const assert = require("assert");
const { execFileSync } = require("child_process");
const {
	TraceMap,
	decodedMappings,
	originalPositionFor
} = require("@jridgewell/trace-mapping");
const syntax = require("webpack").javascript.syntax;
/** @typedef {import("../../../../lib/javascript/syntax-parser").JavascriptProcessOptions & {mode: "minify" | "beautify"}} Options */
/** @typedef {{first: string, next: string, plain: string, renamed: string, renamePlain: string}} Phases */
/** @typedef {{id: number, name: string, file: string, sourceType: "script" | "module", options: Options, label: string, unchanged: boolean, observation: "function-quote" | "explicit-reflection" | null, shared: "destination-read" | "left-binding" | null, requiresStable: boolean, sharedExpectedFirst?: string | null, alphaName?: boolean, control: Phases}} Profile */
/** @typedef {{lines: string[], threw: {constructor: string, name: string, message: string} | null, goal: string, namespace: string[] | null, probe: {strict: boolean, arguments: boolean, commonjs: boolean, eventHandler: boolean}}} NativeReceipt */
/**
 * @param {unknown} n a parsed field
 * @returns {unknown} its position-free shape
 */
function normalize(n) {
	if (n === null || typeof n !== "object")
		return typeof n === "bigint" ? String(n) + "n" : n;
	if (Array.isArray(n)) return n.map(normalize);
	const o = {};
	for (const [k, v] of Object.entries(n))
		if (!["start", "end", "loc", "range", "raw"].includes(k))
			o[k] = normalize(v);
	return o;
}
/**
 * @param {string} code the printed program
 * @param {number} arity the observed arity
 * @returns {object} its binding-preserving descriptor
 */
function descriptor(code, arity) {
	const h = syntax.parser.parseProgram(code, 0, { sourceType: "module" }),
		tree = syntax.parser.toEstreeObject(h),
		found = [],
		variables = [];
	function walk(n, fn = null) {
		if (!n || typeof n !== "object") return;
		if (Array.isArray(n)) {
			n.forEach((x) => walk(x, fn));
			return;
		}
		const f = [
			"FunctionDeclaration",
			"FunctionExpression",
			"ArrowFunctionExpression"
		].includes(n.type)
			? n
			: fn;
		if (n.type === "VariableDeclarator" && fn === null) variables.push(n);
		if (
			[
				"FunctionDeclaration",
				"FunctionExpression",
				"ArrowFunctionExpression"
			].includes(n.type) &&
			n.params.length === arity
		)
			found.push(n);
		for (const [k, v] of Object.entries(n))
			if (
				!["start", "end", "loc", "range", "raw"].includes(k) &&
				v &&
				typeof v === "object"
			)
				walk(v, f);
	}
	walk(tree);
	assert.equal(found.length, 1, "unique observed function");
	const fn = found[0],
		names = fn.params.map((p) => p.name),
		value = fn.body.type === "BlockStatement" ? fn.body.body[0] : fn.body;
	let kind,
		argumentsList,
		method,
		free = null;
	if (
		value.type === "ReturnStatement" &&
		value.argument.type === "CallExpression"
	) {
		kind = "return-join";
		method = value.argument.callee.property.name;
		argumentsList = value.argument.callee.object.elements;
		assert.equal(value.argument.arguments[0].value, "|");
	} else if (
		value.type === "ExpressionStatement" &&
		value.expression.type === "CallExpression"
	) {
		kind = "effect-log";
		method = value.expression.callee.property.name;
		argumentsList = value.expression.arguments.slice(1);
		const name = value.expression.arguments[0].name,
			defs = variables.filter((d) => d.id.name === name);
		assert.equal(defs.length, 1, "same free data binding");
		free = normalize(defs[0].init);
	} else if (
		value.type === "ReturnStatement" &&
		value.argument.type === "ArrayExpression"
	) {
		kind = "return-array";
		method = null;
		argumentsList = value.argument.elements;
	} else if (value.type === "ArrayExpression") {
		kind = "return-array";
		method = null;
		argumentsList = value.elements;
	} else throw Error("unreviewed observed function body");
	const indices = argumentsList.map((e) => names.indexOf(e.name));
	assert.deepEqual(
		indices,
		Array.from({ length: arity }, (_, i) => i)
	);
	return {
		type: fn.type,
		async: fn.async,
		generator: fn.generator,
		arity,
		kind,
		method,
		indices,
		free
	};
}
/**
 * @param {string} line one raw engine message
 * @returns {{prefix: string, body: string, suffix: string} | null} its exact quoted-function boundaries
 */
function quoted(line) {
	const start = line.indexOf("function("),
		end = line.indexOf("})',", start);
	if (start === -1 || end === -1) return null;
	return {
		prefix: line.slice(0, start),
		body: line.slice(start, end + 1),
		suffix: line.slice(end + 1)
	};
}
/** Compares only the deliberately written reflection observation. Ordinary output is held separately.
 * @param {Profile & Phases} old the prior phase codes
 * @param {Profile & Phases} fresh the current phase codes
 * @param {NativeReceipt} a the prior native receipt
 * @param {NativeReceipt} b the current native receipt
 * @param {keyof Phases} phase the compared phase
 * @param {string} host the native host
 * @returns {number} how many explicitly excluded observations differ
 */
function observation(old, fresh, a, b, phase, host) {
	assert.equal(a.goal, b.goal);
	assert.deepEqual(a.probe, b.probe);
	assert.deepEqual(a.threw, b.threw);
	assert.deepEqual(a.namespace, b.namespace);
	assert.equal(a.lines.length, b.lines.length);
	const changes = [];
	for (let i = 0; i < a.lines.length; i++) {
		const x = a.lines[i],
			y = b.lines[i];
		if (x === y) continue;
		if (old.observation === "function-quote") {
			const q = quoted(x),
				r = quoted(y);
			assert(q && r, "delta outside reviewed quoted Function syntax");
			assert.equal(q.prefix, r.prefix, "non-function error prefix changed");
			assert.equal(q.suffix, r.suffix, "non-function error suffix changed");
			assert.deepEqual(
				descriptor(old[phase], 8),
				descriptor(fresh[phase], 8),
				"callback bindings/free data changed"
			);
			changes.push({
				line: i,
				category: "engine-quoted-function-text",
				control: x,
				candidate: y
			});
		} else {
			assert(old.observation === "explicit-reflection");
			assert(
				(x.startsWith("OBSNAME ") && y.startsWith("OBSNAME ")) ||
					(x.startsWith("OBSTEXT ") && y.startsWith("OBSTEXT ")),
				"ordinary stdout changed"
			);
			assert.deepEqual(
				descriptor(old[phase], 2),
				descriptor(fresh[phase], 2),
				"observed function binding/body changed"
			);
			changes.push({
				line: i,
				category: x.startsWith("OBSNAME ")
					? "explicit-function-name"
					: "explicit-function-text",
				control: x,
				candidate: y
			});
		}
	}
	return changes.length;
}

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
		const result = {};
		for (const [key, field] of Object.entries(value)) {
			if (["start", "end", "loc", "range", "raw"].includes(key)) continue;
			result[key] =
				value.type === "Identifier" &&
				key === "name" &&
				bindings.has(value.start)
					? bindings.get(value.start)
					: shape(field);
		}
		return result;
	}
	return shape(tree);
}

/**
 * Holds the already-owned unread initializer's native effects and physical roles.
 * @param {string} source the unmodified canonical fixture source
 * @returns {{profiles: number, actualScript: number, actualModule: number, actualCommonJS: number, actualEventHandler: number, maps: number, sharedIR: number, observationProfiles: number, recovered: boolean}} exercised checks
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
	// One of its functions declaring a `var` unwraps where printed again.
	if (
		processor.process(first, { ...canonical, mangle: false }).code.length >
		first.length
	) {
		throw new Error("the unread compound initializer still needs compression");
	}
	const directory = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-compound-read-")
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
									declarator = tree.field(0, Field.declarations, declaration),
									id = tree.field(0, Field.id, declarator);
								if (profile.shared === "destination-read") {
									const next = tree.field(2, Field.body, body);
									assert.equal(tree.type(next), NodeType.ExpressionStatement);
									tree.set(next, "expression", id);
								} else {
									const firstDeclaration = tree.field(0, Field.body, body),
										width = tree.field(
											0,
											Field.id,
											tree.field(0, Field.declarations, firstDeclaration)
										);
									let init = tree.field(0, Field.init, declarator);
									while (tree.type(init) === NodeType.ParenthesizedExpression)
										init = tree.field(0, Field.expression, init);
									assert.equal(tree.type(init), NodeType.AssignmentExpression);
									tree.set(init, "left", width);
								}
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
				assert.equal(result.map.sourcesContent[0], text);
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
								segment[4] >= 0 && segment[4] < trace.names.length,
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
				assert(printed.next.length <= printed.first.length, "the qualified owner still needs compression");
			if (profile.sharedExpectedFirst)
				assert.equal(printed.first, profile.sharedExpectedFirst);
			if (profile.label === "beautify")
				assert(
					printed.first.includes("\n"),
					"beautify was not actually enabled"
				);
			for (const [left, right] of [
				["first", "next"],
				["first", "plain"],
				["first", "renamed"],
				["renamed", "renamePlain"]
			]) {
				if (profile.control[left] === profile.control[right]) {
					if (profile.alphaName && left === "first" && right === "renamed") {
						assert.equal(profile.id, 147);
						assert.equal(profile.name, "argument-effects");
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
				if (profile.observation) {
					// These written probes deliberately read function names/text. Preserve
					// the raw receipts; only their reviewed alpha-shaped observation is excluded.
					observation(
						{ ...profile, ...profile.control },
						{ ...profile, ...printed },
						before.out,
						after.out,
						phase,
						host
					);
				} else
					assert.equal(
						after.raw,
						before.raw,
						"ordinary or custom authored output changed"
					);
				if (
					profile.name === "target" ||
					profile.name === "custom-error" ||
					["argument-effects", "arguments-frame", "receiver-frame"].includes(
						profile.name
					) ||
					profile.shared
				)
					assert.equal(
						after.raw,
						written.raw,
						"positive source behavior changed"
					);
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
		const statement = A.field(1, Field.body, program),
			sequence = A.field(0, Field.expression, statement),
			call = A.field(0, Field.expressions, sequence),
			value = A.field(2, Field.arguments, call);
		assert.equal(A.type(value), NodeType.Literal);
		assert.equal(A.value(value), 1);
		const position = originalPositionFor(new TraceMap(mapped.map), {
			line: 1,
			column: A.start(value)
		});
		const offset =
				source.indexOf("return width;", source.indexOf("function unread")) +
				"return ".length,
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
							throw new Error("owned compound counter failure");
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
				error.message === "owned compound counter failure";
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
						return `compound${index}`;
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
			observationProfiles: profiles.filter((profile) => profile.observation)
				.length,
			recovered: true
		};
	} finally {
		fs.rmSync(directory, { recursive: true, force: true });
	}
};
