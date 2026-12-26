"use strict";

// cspell:ignore defun destructurings dstr fargs feeback fnames fromindex inof lref napi plotly reminify reminifies rtrn targetbuffer targettype tointeger trlg ufuzz

// Holds webpack's JavaScript minifier, the one `SourceProcessor` pass production
// runs, to every test terser, swc and oxc write for theirs. Each source of each
// corpus below is minified by webpack and by terser, the minifier it replaces,
// under the same options, and:
// 1. webpack's output must run the same: where the test states what its input
//    prints, run in terser's own sandbox it must print that too, and webpack
//    must refuse a source where terser does, and only there, unless
//    REFUSED_BY_REFERENCE or REFUSED_BY_WEBPACK lists why;
// 2. summed over each corpus, webpack's output must gzip no bigger than terser's;
// 3. where swc records its own output, webpack's must be no bigger (gzip, then
//    raw), unless SWC_SMALLER lists why, nor than oxc's unless OXC_SMALLER does
//    (`rivalSmallerByDesign.js` adds to both what no minifier change closes);
//    JS_MINIFY_REPORT names a file to tally where it is worse, the same and better;
//    JS_PASSES=<n> minifies webpack's output again n-1 times, measuring what more
//    passes would close, which the one pass is still to.

const { spawnSync } = require("child_process");
const { createHash } = require("crypto");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { pathToFileURL } = require("url");
const vm = require("vm");
const zlib = require("zlib");
const acorn = require("acorn");
const { printer } = require("../../lib/javascript/syntax");
const JavascriptMinifier = require("../helpers/JavascriptMinifier");
const BY_DESIGN = require("../helpers/rivalSmallerByDesign");
const { claimInPart, currentPart } = require("../helpers/testParts");

const OXC_SMALLER = {
	...require("../helpers/oxcSmaller"),
	...BY_DESIGN.OXC_SMALLER
};
const SWC_SMALLER = {
	...require("../helpers/swcSmaller"),
	...BY_DESIGN.SWC_SMALLER
};

/** @import { CompressOptions, FormatOptions, MangleOptions, MinifyOptions, ParseOptions } from "terser" */
/** @import { MinifyOptions as OxcMinifyOptions } from "oxc-minify" */
/** @import { JavascriptProcessOptions } from "../../lib/javascript/syntax-parser.js" */
/** @typedef {(code: string, options: MinifyOptions) => Promise<{ code?: string }> | { code?: string }} Minify */
/** @typedef {{ code?: string, error?: string }} Outcome */
/** @typedef {{ expected: string | Error | true, input: string, prepend: string, microtasks?: boolean, strict?: boolean }} Stdout */
/** @typedef {{ compress?: CompressOptions | false, mangle?: MangleOptions | boolean, format?: FormatOptions, parse?: ParseOptions }} OwnOptions */
/** @typedef {{ name: string, input: string, module?: boolean, invalid?: boolean, own?: OwnOptions, stdout?: Stdout, reminify?: boolean, rival?: { name: string, code: string } }} Source */
/**
 * A node of terser's own tree, its fields named as this file reads them.
 * @typedef {{ value: string, segments: TerserNode[], name: string, print_to_string: (options: FormatOptions) => string, elements: TerserNode[], expression: TerserNode, args: TerserNode[], label: TerserNode, body: TerserNode & TerserNode[], start: { pos: number }, left: TerserNode, right: TerserNode, operator: string }} TerserNode
 */
/** @typedef {Record<"AST_Array" | "AST_Assign" | "AST_BlockStatement" | "AST_Boolean" | "AST_Call" | "AST_LabeledStatement" | "AST_SimpleStatement" | "AST_String" | "AST_TemplateString", new () => TerserNode & { TYPE: string }>} TerserClasses */
/** @typedef {TerserClasses & Pick<CaseReader, "parse"> & Sandbox & { minify_sync: (code: string, options: MinifyOptions) => void }} TerserModule what one of the modules read exports */
/** @typedef {{ run_code: (code: string, prepend: string) => string | Error, same_stdout: (expected: string | Error, actual: string | Error) => boolean }} Sandbox */
/** @typedef {{ reminify: boolean, input?: string, options?: CompressOptions, mangle?: MangleOptions | boolean, beautify?: FormatOptions, format?: FormatOptions, parse?: ParseOptions, expect_stdout?: string | Error | boolean, node_version?: string, prepend_code?: string }} CompressCase */
/** @typedef {{ AST: TerserClasses, parse: (code: string, options: ParseOptions & { filename?: string }) => TerserNode, knows: (group: "compress" | "mangle", key: string) => boolean }} CaseReader */
/** @typedef {{ name: string, files: string[] }} Group */
/** @typedef {{ name: string, submodule: string, directory: string, groups: () => Group[], read: (file: string, reader: CaseReader) => Source[], optionSets: string[], minimum: number, minimumOwn?: number, minimumRun?: number, minimumRival?: number, ownOptionsKnown?: boolean, ownDefaultsNamed?: boolean, withoutOxc?: boolean }} Corpus */
/** @typedef {{ source: string, rival: string, ours: number, theirs: number, oursGzip: number, theirsGzip: number }} Lead */
/** @typedef {"worse" | "same" | "better"} Standing */

const externalDir = path.resolve(__dirname, "../external");
const referenceDir = path.join(externalDir, "terser");
const swcTestsDir = path.join(
	externalDir,
	"swc/crates/swc_ecma_minifier/tests"
);
const oxcTestsDir = path.join(externalDir, "oxc/crates/oxc_minifier/tests");

// A group minifies each of its sources once per option set, with both minifiers.
const GROUP_TIMEOUT = 600000;
// Sources a part claims at once: enough that oxc's batches stay few.
const CLAIM_SIZE = 100;

/**
 * An option value, copied so neither minifier sees what the other wrote into
 * it; functions and regular expressions are kept as they are.
 * @template T
 * @param {T} value an option value
 * @returns {T} a copy of it
 */
const copy = (value) => {
	if (Array.isArray(value)) {
		return /** @type {T & T[keyof T][]} */ (value.map(copy));
	}
	if (value && typeof value === "object" && !(value instanceof RegExp)) {
		/** @type {Record<string, T[keyof T]>} */
		const result = {};
		for (const [key, inner] of Object.entries(
			/** @type {Record<string, T[keyof T]>} */ (value)
		)) {
			result[key] = copy(inner);
		}
		return /** @type {T} */ (result);
	}
	return value;
};

/**
 * A case keeping function or class names prints them, so a set it is run under
 * keeps them too.
 * @param {Source["own"]} own the case's own options
 * @returns {Pick<MinifyOptions, "keep_fnames" | "keep_classnames">} those it names
 */
const keptNames = (own) => {
	const compress = own && own.compress;
	if (!compress || typeof compress !== "object") return {};
	/** @type {Pick<MinifyOptions, "keep_fnames" | "keep_classnames">} */
	const names = {};
	if (compress.keep_fnames !== undefined) {
		names.keep_fnames = compress.keep_fnames;
	}
	if (compress.keep_classnames !== undefined) {
		names.keep_classnames = compress.keep_classnames;
	}
	return names;
};

/**
 * The options as webpack's printer reads them: it writes minified output only,
 * so the reference is asked for that too, with every layout option at its default.
 * @param {MinifyOptions} options options for either minifier
 * @returns {MinifyOptions} the same, less the layout options
 */
const withoutLayout = (options) => {
	const result = { ...options };
	// `output` is terser's older name for `format`.
	for (const key of /** @type {const} */ (["format", "output"])) {
		const given = result[key];
		if (!given || typeof given !== "object") continue;
		const format = { ...given };
		for (const name of printer.IGNORED_FORMAT_OPTIONS) {
			// terser reads its own snake_case spelling, which the printer aliases.
			delete format[/** @type {keyof FormatOptions} */ (name)];
			delete format[
				/** @type {keyof FormatOptions} */ (
					name.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`)
				)
			];
		}
		result[key] = format;
	}
	return result;
};

/**
 * The option sets a source can be minified under, by name. A set returning
 * undefined does not apply to that source.
 * @type {Record<string, (source: Source) => MinifyOptions | undefined>}
 */
const OPTION_SETS = {
	"its own options": ({ own }) =>
		own && {
			compress:
				own.compress && own.compress.defaults !== undefined
					? copy(own.compress)
					: { defaults: false, ...copy(own.compress) },
			mangle: copy(own.mangle) || false,
			format: copy(own.format),
			parse: copy(own.parse)
		},
	"the default minimizer's options": ({ own, module }) => ({
		compress: { passes: 2 },
		mangle: true,
		module,
		...keptNames(own),
		...(own && { parse: copy(own.parse) })
	}),
	"printing alone": ({ own, module }) => ({
		compress: false,
		mangle: false,
		module,
		...(own && { parse: copy(own.parse) })
	}),
	"a module mangled at its top level": ({ own }) => ({
		compress: { passes: 2 },
		mangle: { toplevel: true },
		module: true,
		...keptNames(own),
		...(own && { parse: copy(own.parse) })
	})
};

const reminifyFile = path.join(referenceDir, "test/ufuzz.json");

// The sets terser's runner reminifies a case stating its stdout with, keeping
// the case's own `keep_fnames` and `keep_classnames`, unless it opts out.
if (fs.existsSync(reminifyFile)) {
	for (const [index, set] of JSON.parse(
		fs.readFileSync(reminifyFile, "utf8")
	).entries()) {
		OPTION_SETS[`reminify ${index} ${JSON.stringify(set)}`] = ({
			own,
			stdout,
			reminify
		}) =>
			stdout && reminify ? { ...copy(set), ...keptNames(own) } : undefined;
	}
}

// terser's sandbox runs code with no time limit, so an output that never ends
// would hang the suite rather than fail it.
const RUN_TIMEOUT = 5000;

/**
 * @param {string} directory a directory
 * @returns {string[]} every `.js` file under it, sorted
 */
const listFiles = (directory) =>
	fs
		.readdirSync(directory, { withFileTypes: true })
		.flatMap((entry) =>
			entry.isDirectory()
				? listFiles(path.join(directory, entry.name))
				: entry.name.endsWith(".js")
					? [path.join(directory, entry.name)]
					: []
		)
		.sort();

/**
 * @param {string} range a case's `node_version`
 * @returns {boolean} whether this Node is in it
 */
const nodeSatisfies = (range) => {
	const match = /^>=\s*(\d+)(?:\.0\.0)?$/.exec(range);
	if (!match) throw new Error(`Unsupported node_version "${range}"`);
	return Number(process.versions.node.split(".", 1)[0]) >= Number(match[1]);
};

/**
 * @param {TerserNode} node a string or an array of strings in a terser case
 * @param {TerserClasses} AST terser's node classes
 * @param {string} name the file, for the error
 * @returns {string} the text, array elements joined by lines
 */
const readStringList = (node, AST, name) => {
	if (node instanceof AST.AST_String) return node.value;
	if (node instanceof AST.AST_Array) {
		return node.elements
			.map((element) => readStringList(element, AST, name))
			.join("\n");
	}
	throw new Error(`Expected a string or an array of strings in ${name}`);
};

/**
 * A case's `expect_stdout`: `true` for whatever its input prints, an error it
 * throws, or the lines it prints.
 * @param {TerserNode} node the value
 * @param {TerserClasses} AST terser's node classes
 * @param {string} name the file, for the error
 * @returns {string | Error | true} what the case expects
 */
const readExpectedStdout = (node, AST, name) => {
	if (node instanceof AST.AST_Boolean) {
		return /** @type {string | true} */ (node.value);
	}
	if (node instanceof AST.AST_Call) {
		const Errors = /** @type {{ [name: string]: ErrorConstructor }} */ ({
			Error,
			EvalError,
			RangeError,
			ReferenceError,
			SyntaxError,
			TypeError,
			URIError
		});
		return new Errors[node.expression.name](
			...node.args.map((arg) => arg.value)
		);
	}
	return `${readStringList(node, AST, name)}\n`;
};

/** @type {Set<string> | undefined} */
let swcPortPassing;

/**
 * What swc recorded for its port of one of terser's cases, where its harness
 * holds the port to that output: listed as passing, and not left empty.
 * @param {string} file the case's file, as terser names it
 * @param {string} label the case's label
 * @returns {{ name: string, code: string } | undefined} swc's output
 */
const readSwcPortOutput = (file, label) => {
	if (!isPresent(swcTestsDir)) return undefined;
	if (swcPortPassing === undefined) {
		swcPortPassing = new Set(
			fs
				.readFileSync(path.join(swcTestsDir, "passing.txt"), "utf8")
				.split("\n")
				.map((line) => line.trim())
		);
	}
	// swc ported the files before terser renamed `drop_unused.js` and others
	// to `drop-unused.js`, and keeps the older spelling.
	for (const name of new Set([file.replace(/-/g, "_"), file])) {
		const output = path.join(
			swcTestsDir,
			"terser/compress",
			name,
			label,
			"output.js"
		);
		if (
			swcPortPassing.has(`${name}/${label}/input.js`) &&
			fs.existsSync(output)
		) {
			const code = fs.readFileSync(output, "utf8");
			return code.trim() === "" ? undefined : { name: "swc", code };
		}
	}
	return undefined;
};

/**
 * Every case in one of terser's `test/compress` files, as its runner reads it:
 * a labeled block holding `input`, and assignments naming the options.
 * @param {string} file the file
 * @param {CaseReader} reader terser's own modules, unpatched
 * @returns {Source[]} its cases
 */
const readCompressCases = (file, { AST, parse }) => {
	const text = fs.readFileSync(file, "utf8");
	const name = path.basename(file);
	/**
	 * @param {number} position where an option literal starts
	 * @returns {string | OwnOptions[keyof OwnOptions]} its value
	 */
	const readValue = (position) => {
		const expression = acorn.parseExpressionAt(text, position, {
			ecmaVersion: "latest"
		});
		// eslint-disable-next-line no-new-func
		return new Function(
			`return (${text.slice(expression.start, expression.end)});`
		)();
	};
	/**
	 * @param {number} position where a block's `{` is
	 * @returns {string} the source between its braces
	 */
	const blockBody = (position) => {
		let depth = 0;
		for (const token of acorn.tokenizer(text.slice(position), {
			ecmaVersion: "latest"
		})) {
			const label = token.type.label;
			if (label === "{" || label === "${") {
				depth++;
			} else if (label === "}" && --depth === 0) {
				return text.slice(position + 1, position + token.start);
			}
		}
		throw new Error(`Unbalanced block in ${name} at ${position}`);
	};
	/** @type {Source[]} */
	const cases = [];
	for (const statement of parse(text, { filename: name }).body) {
		if (!(statement instanceof AST.AST_LabeledStatement)) continue;
		/** @type {CompressCase & { [name: string]: string | Error | boolean | OwnOptions[keyof OwnOptions] }} */
		const test = { reminify: true };
		for (const node of statement.body.body) {
			if (node instanceof AST.AST_LabeledStatement) {
				const label = node.label.name;
				const { body } = node;
				if (body instanceof AST.AST_BlockStatement) {
					test[label] = blockBody(body.start.pos);
				} else if (!(body instanceof AST.AST_SimpleStatement)) {
					// Nothing
				} else if (label === "expect_stdout") {
					test.expect_stdout = readExpectedStdout(body.body, AST, name);
				} else if (label === "reminify") {
					test.reminify = /** @type {boolean} */ (
						/** @type {string | boolean} */ (body.body.value)
					);
				} else if (label === "node_version" || label === "prepend_code") {
					test[label] = readStringList(body.body, AST, name);
				} else if (body.body instanceof AST.AST_TemplateString) {
					test[label] = body.body.segments[0].value;
				}
			} else if (
				node instanceof AST.AST_SimpleStatement &&
				node.body instanceof AST.AST_Assign
			) {
				test[node.body.left.name] = readValue(node.body.right.start.pos);
			}
		}
		if (typeof test.input !== "string") continue;
		const format = test.beautify || test.format;
		cases.push({
			name: `${path.basename(file, ".js")}/${statement.label.name}`,
			input: test.input,
			own: {
				compress: test.options,
				mangle: test.mangle,
				format,
				parse: test.parse
			},
			reminify: test.reminify,
			// Run as terser's runner runs it: parsed and printed by the reference.
			stdout:
				test.expect_stdout !== undefined &&
				test.expect_stdout !== false &&
				(!test.node_version || nodeSatisfies(test.node_version))
					? {
							expected: test.expect_stdout,
							input: parse(test.input, { ...test.parse }).print_to_string({
								...format
							}),
							prepend: test.prepend_code || "",
							strict: true
						}
					: undefined,
			rival: readSwcPortOutput(path.basename(file, ".js"), statement.label.name)
		});
	}
	return cases;
};

/**
 * @param {string} file a file
 * @returns {Source[]} the file as one source
 */
const readWholeFile = (file) => [
	{
		// Named by its path: many directories hold a file of the same name.
		name: path
			.relative(path.join(referenceDir, "test/input"), file)
			.split(path.sep)
			.join("/"),
		input: fs.readFileSync(file, "utf8")
	}
];

/**
 * @param {string} file a test262 test
 * @returns {Source[]} the test as one source, a module where its flags say so,
 * and invalid where it expects a parse or early error
 */
const readTest262File = (file) => {
	const input = fs.readFileSync(file, "utf8");
	return [
		{
			name: path.basename(file),
			input,
			module: /flags:.*\bmodule\b/.test(input),
			invalid: /negative:\s*\n\s*phase:\s*parse\b/.test(input)
		}
	];
};

/**
 * An options object with only the keys terser reads: swc's tests name a few of
 * their own, and terser refuses a whole object over one it does not know, which
 * would leave none of the test's other options run.
 * @template {CompressOptions | MangleOptions | boolean | undefined} T
 * @param {T} options as the test names them
 * @param {"compress" | "mangle"} group which of terser's options they are
 * @param {CaseReader["knows"]} knows whether terser reads a key
 * @returns {T} those it reads
 */
const knownTo = (options, group, knows) =>
	options && typeof options === "object"
		? /** @type {T & Record<string, T[keyof T]>} */ (
				Object.fromEntries(
					Object.entries(
						/** @type {Record<string, T[keyof T]>} */ (options)
					).filter(([key]) => knows(group, key))
				)
			)
		: options;

/**
 * @param {string} input a source
 * @returns {boolean} whether it parses only as a module
 */
const readsAsModule = (input) => {
	try {
		acorn.parse(input, { ecmaVersion: "latest", sourceType: "script" });
		return false;
	} catch (_err) {
		try {
			acorn.parse(input, { ecmaVersion: "latest", sourceType: "module" });
			return true;
		} catch (_err2) {
			// Neither: both minifiers are held to refusing it alike.
			return false;
		}
	}
};

// What stands for swc's `passes: 0`, which it runs until nothing changes.
const SWC_UNBOUNDED_PASSES = 10;

/**
 * One of swc's minifier tests, as swc's own harness reads it: the compress
 * options of the nearest `config.json` up the tree, and a `mangle.json` beside
 * the input. A source that parses only as a module is read as one.
 * @param {string} file the input
 * @param {CaseReader} reader terser's own modules, unpatched
 * @returns {Source[]} the test as one source
 */
const readSwcTest = (file, { knows }) => {
	if (!knows) {
		throw new Error(
			"swc's tests are read with terser's own options, from test/external/terser, which is not checked out"
		);
	}
	const input = fs.readFileSync(file, "utf8");
	/**
	 * @param {string} at a file
	 * @returns {(CompressOptions & MangleOptions & { topLevel?: boolean }) | undefined} its JSON, or undefined where there is none
	 */
	const readJson = (at) =>
		fs.existsSync(at) ? JSON.parse(fs.readFileSync(at, "utf8")) : undefined;
	let dir = path.dirname(file);
	while (
		dir.startsWith(swcTestsDir) &&
		!fs.existsSync(path.join(dir, "config.json"))
	) {
		dir = path.dirname(dir);
	}
	// swc reads a config that leaves `defaults` unnamed as naming it true, where
	// terser's own tests leave it off; read as terser's, most passes never run.
	const compress = dir.startsWith(swcTestsDir)
		? { defaults: true, ...readJson(path.join(dir, "config.json")) }
		: undefined;
	// swc repeats its passes until one changes nothing where `passes` is 0 or
	// unset; terser, given more, stops once a pass leaves the tree no smaller.
	if (compress && !compress.passes) compress.passes = SWC_UNBOUNDED_PASSES;
	const [area] = path.relative(swcTestsDir, file).split(path.sep);
	const mangle = readJson(path.join(path.dirname(file), "mangle.json"));
	// swc also reads its Rust field's camelCase spelling, which terser does not.
	if (mangle && mangle.topLevel !== undefined) {
		mangle.toplevel = mangle.topLevel;
		delete mangle.topLevel;
	}
	const module = readsAsModule(input);
	const expectedStdout = path.join(path.dirname(file), "expected.stdout");
	// swc records what it wrote for each test beside its input, and for each
	// project under `output`, the way its harness compares them.
	const rival =
		area === "projects"
			? path.join(swcTestsDir, "projects/output", path.basename(file))
			: path.join(path.dirname(file), "output.js");
	return [
		{
			// Written with `/` on every platform, as the tables keyed by it are.
			name: path.relative(swcTestsDir, file).split(path.sep).join("/"),
			input,
			module,
			own: compress && {
				compress: knownTo(compress, "compress", knows),
				// swc's harness mangles its `full` tests at the top level.
				mangle: knownTo(
					mangle || (area === "full" ? { toplevel: true } : undefined),
					"mangle",
					knows
				),
				format: undefined,
				parse: undefined
			},
			// Run as swc's harness runs it, after its own helpers; the sandbox
			// runs a script, so a module is left to the bytes alone.
			stdout:
				!module && fs.existsSync(expectedStdout)
					? {
							expected: fs.readFileSync(expectedStdout, "utf8"),
							input,
							prepend: fs.readFileSync(
								path.join(swcTestsDir, "terser_exec_base.js"),
								"utf8"
							)
						}
					: undefined,
			rival: fs.existsSync(rival)
				? { name: "swc", code: fs.readFileSync(rival, "utf8") }
				: undefined
		}
	];
};

/**
 * A Rust string literal starting at `at`, read as Rust reads it: `r#"…"#` raw,
 * or `"…"` with its escapes.
 * @param {string} text the source
 * @param {number} at where a literal may start
 * @returns {{ value: string, end: number } | undefined} the string, and where it ends
 */
const readRustString = (text, at) => {
	const raw = /^r(#*)"/.exec(text.slice(at, at + 16));
	if (raw) {
		const close = `"${raw[1]}`;
		const start = at + raw[0].length;
		const end = text.indexOf(close, start);
		return { value: text.slice(start, end), end: end + close.length };
	}
	if (text[at] !== '"') return undefined;
	/** @type {Record<string, string>} */
	const escaped = {
		n: "\n",
		r: "\r",
		t: "\t",
		0: "\0",
		"\\": "\\",
		'"': '"',
		"'": "'"
	};
	let value = "";
	let i = at + 1;
	for (; text[i] !== '"'; i++) {
		if (text[i] !== "\\") {
			value += text[i];
			continue;
		}
		const next = text[++i];
		if (next === "u") {
			const close = text.indexOf("}", i);
			value += String.fromCodePoint(
				Number.parseInt(text.slice(i + 2, close), 16)
			);
			i = close;
		} else if (next === "x") {
			value += String.fromCharCode(
				Number.parseInt(text.slice(i + 1, i + 3), 16)
			);
			i += 2;
		} else if (next === "\n") {
			// A line continuation, which drops the break and the indent after it.
			while (/\s/.test(text[i + 1])) i++;
		} else {
			value += escaped[next];
		}
	}
	return { value, end: i + 1 };
};

// The mangle options swc's exec tests run with, by the helper each calls.
const SWC_EXEC_MANGLE = { keep_fnames: true, toplevel: true };

/**
 * The tests swc writes inline in `exec.rs`, as the helper each calls runs them:
 * its source, and a config read with `defaults` on where it leaves it unnamed.
 * @param {string} file `exec.rs`
 * @param {CaseReader} reader terser's own modules, unpatched
 * @returns {Source[]} one source per test
 */
const readSwcExecTests = (file, { knows }) => {
	const text = fs.readFileSync(file, "utf8");
	/** @type {Source[]} */
	const sources = [];
	for (const test of text.split("#[test]").slice(1)) {
		const name = /** @type {RegExpExecArray} */ (/fn\s+(\w+)/.exec(test))[1];
		const call =
			/\b(run_exec_test|run_default_exec_test|run_mangle_props_exec_test)\(/.exec(
				test
			);
		// A test with a harness of its own, which reads no one source.
		if (!call) continue;
		/** @type {Map<string, string>} */
		const bound = new Map();
		for (const binding of test.matchAll(/let\s+(\w+)\s*=\s*/g)) {
			const literal = readRustString(
				test,
				/** @type {number} */ (binding.index) + binding[0].length
			);
			if (literal) bound.set(binding[1], literal.value);
		}
		/** @type {(string | boolean | undefined)[]} */
		const args = [];
		let i = call.index + call[0].length;
		for (;;) {
			while (/[\s,]/.test(test[i])) i++;
			if (test[i] === ")") break;
			const literal = readRustString(test, i);
			if (literal) {
				args.push(literal.value);
				i = literal.end;
				continue;
			}
			const word = /^\w+/.exec(test.slice(i));
			if (!word) throw new Error(`Unread argument to ${call[1]} in ${name}`);
			args.push(
				word[0] === "true"
					? true
					: word[0] === "false"
						? false
						: bound.get(word[0])
			);
			i += word[0].length;
		}
		const [input, config, skipMangle] = args;
		if (typeof input !== "string") {
			throw new Error(`Unread source for ${call[1]} in ${name}`);
		}
		/** @type {CompressOptions | false} */
		let compress = { defaults: true, toplevel: true };
		/** @type {MangleOptions | boolean} */
		let mangle = SWC_EXEC_MANGLE;
		if (call[1] === "run_exec_test") {
			compress = {
				defaults: true,
				...JSON.parse(/** @type {string} */ (config))
			};
			mangle = skipMangle ? false : SWC_EXEC_MANGLE;
		} else if (call[1] === "run_mangle_props_exec_test") {
			compress = false;
			mangle = { toplevel: true, properties: {} };
		}
		const module = readsAsModule(input);
		sources.push({
			name,
			input,
			module,
			own: {
				compress: knownTo(compress, "compress", knows),
				mangle: knownTo(mangle, "mangle", knows),
				format: undefined,
				parse: undefined
			},
			// swc's harness requires the output to print what the input prints,
			// promise callbacks included.
			stdout: module
				? undefined
				: { expected: true, input, prepend: "", microtasks: true }
		});
	}
	return sources;
};

/**
 * The tests swc writes inline in `mangle.rs`: each source, and the options its
 * `MangleOptions` literal names. Rust spells three of terser's options its own
 * way, `top_level`, `props` and `atom!` names, so those are read by name; a
 * field terser does not read is cut as any other test's is.
 * @param {string} file `mangle.rs`
 * @param {CaseReader} reader terser's own modules, unpatched
 * @returns {Source[]} one source per test
 */
const readSwcMangleTests = (file, { knows }) => {
	const text = fs.readFileSync(file, "utf8");
	/**
	 * @param {string} list a `vec![atom!("…"), …]`
	 * @returns {string[]} the names in it
	 */
	const atoms = (list) =>
		[...list.matchAll(/atom!\("([^"]*)"\)/g)].map((m) => m[1]);
	/** @type {Source[]} */
	const sources = [];
	for (const test of text.split("#[test]").slice(1)) {
		const name = /** @type {RegExpExecArray} */ (/fn\s+(\w+)/.exec(test))[1];
		const binding = /let\s+src\s*=\s*/.exec(test);
		const at = test.indexOf("MangleOptions {");
		if (!binding || at === -1) continue;
		const literal = readRustString(
			test,
			/** @type {number} */ (binding.index) + binding[0].length
		);
		if (!literal) throw new Error(`Unread source in ${name}`);
		const struct = test.slice(at);
		const props =
			/props:\s*Some\(ManglePropertiesOptions\s*\{([\s\S]*?)\}\)/.exec(struct);
		const outside = props ? struct.replace(props[0], "") : struct;
		/** @type {MangleOptions & { [name: string]: boolean | string[] | MangleOptions["properties"] }} */
		const mangle = {};
		const topLevel = /top_level:\s*Some\((true|false)\)/.exec(outside);
		if (topLevel) mangle.toplevel = topLevel[1] === "true";
		const reserved = /reserved:\s*(vec!\[[^\]]*\])/.exec(outside);
		if (reserved) mangle.reserved = atoms(reserved[1]);
		for (const field of outside.matchAll(/(\w+):\s*(true|false)\b/g)) {
			mangle[field[1]] = field[2] === "true";
		}
		if (props) {
			const kept = /reserved:\s*(vec!\[[^\]]*\])/.exec(props[1]);
			mangle.properties = kept ? { reserved: atoms(kept[1]) } : {};
		}
		// A field read by none of the above is an option this would drop unseen.
		const read = new Set(["top_level", "reserved", ...Object.keys(mangle)]);
		for (const [scope, fields] of [
			[
				"MangleOptions",
				outside.slice(0, outside.indexOf("..Default::default()"))
			],
			["ManglePropertiesOptions", props ? props[1] : ""]
		]) {
			for (const field of fields
				.replace(/\.\.Default::default\(\)/g, "")
				.matchAll(/(\w+):/g)) {
				if (!read.has(field[1])) {
					throw new Error(`Unread ${scope} field ${field[1]} in ${name}`);
				}
			}
		}
		sources.push({
			name,
			input: literal.value,
			module: readsAsModule(literal.value),
			own: {
				compress: false,
				mangle: knownTo(mangle, "mangle", knows),
				format: undefined,
				parse: undefined
			}
		});
	}
	return sources;
};

/**
 * Where a Rust call's argument list ends, its string literals skipped whole.
 * @param {string} text the Rust source
 * @param {number} at a position inside the argument list
 * @returns {number} the position of its closing parenthesis
 */
const callEnd = (text, at) => {
	let depth = 1;
	for (let i = at; i < text.length; i++) {
		const literal = /["r]/.test(text[i]) ? readRustString(text, i) : undefined;
		if (literal) {
			i = literal.end - 1;
		} else if (text[i] === "(") {
			depth++;
		} else if (text[i] === ")" && --depth === 0) {
			return i;
		}
	}
	return text.length;
};

/**
 * The tests oxc writes inline in its minifier's Rust tests: the source each
 * `test…(` helper call passes first, once per distinct source in a file. Each
 * is named by its file, the Rust test holding it and a hash of the source, so
 * an upstream edit elsewhere in the file renames none of them.
 * @param {string} file one of the test files
 * @returns {Source[]} one source per distinct source
 */
const readOxcTests = (file) => {
	const text = fs.readFileSync(file, "utf8");
	const relative = path.relative(oxcTestsDir, file).split(path.sep).join("/");
	const functions = [...text.matchAll(/\bfn\s+(\w+)/g)];
	let enclosing = -1;
	/** @type {Set<string>} */
	const seen = new Set();
	/** @type {Source[]} */
	const sources = [];
	for (const call of text.matchAll(/\b(test\w*)\(/g)) {
		const index = /** @type {number} */ (call.index);
		while (
			enclosing + 1 < functions.length &&
			/** @type {number} */ (functions[enclosing + 1].index) < index
		) {
			enclosing++;
		}
		// A helper's own definition, not a call to it.
		if (/\bfn\s+$/.test(text.slice(Math.max(0, index - 8), index))) continue;
		let at = index + call[0].length;
		while (/\s/.test(text[at])) at++;
		const literal = readRustString(text, at);
		if (!literal || seen.has(literal.value)) continue;
		// TypeScript, which neither minifier reads, and terser 5.51 loops on a
		// `type` or `interface` declaration it is not told to read as TypeScript.
		const rest = text.slice(literal.end, callEnd(text, literal.end));
		if (/SourceType::(ts|tsx|d_ts)\(/.test(rest)) continue;
		seen.add(literal.value);
		const hash = createHash("sha256")
			.update(literal.value)
			.digest("hex")
			.slice(0, 8);
		const test = enclosing < 0 ? "" : `${functions[enclosing][1]}:`;
		sources.push({
			name: `${relative}:${test}${hash}`,
			input: literal.value,
			module: readsAsModule(literal.value)
		});
	}
	return sources;
};

/**
 * @param {string} directory a directory
 * @returns {string[]} every Rust file under it, sorted
 */
const listRustFiles = (directory) =>
	fs
		.readdirSync(directory, { withFileTypes: true })
		.flatMap((entry) =>
			entry.isDirectory()
				? listRustFiles(path.join(directory, entry.name))
				: entry.name.endsWith(".rs")
					? [path.join(directory, entry.name)]
					: []
		)
		.sort();

/**
 * @param {string} directory a corpus directory
 * @param {number} depth how many directory levels name a group
 * @param {(file: string) => boolean} include which files the corpus holds
 * @returns {() => Group[]} the files grouped by their leading directories
 */
const groupByDirectory = (directory, depth, include) => () => {
	/** @type {Map<string, string[]>} */
	const groups = new Map();
	for (const file of listFiles(directory)) {
		if (!include(file)) continue;
		const parts = path.relative(directory, file).split(path.sep);
		const name = parts.slice(0, Math.min(depth, parts.length - 1)).join("/");
		const files = groups.get(name);
		if (files) files.push(file);
		else groups.set(name, [file]);
	}
	return [...groups].map(([name, files]) => ({ name, files }));
};

/** @type {Corpus[]} */
const CORPORA = [
	{
		name: "terser compress",
		submodule: "test/external/terser",
		directory: path.join(referenceDir, "test/compress"),
		groups: () =>
			listFiles(path.join(referenceDir, "test/compress")).map((file) => ({
				name: path.basename(file),
				files: [file]
			})),
		read: readCompressCases,
		optionSets: Object.keys(OPTION_SETS),
		// 2602 at the pinned 5.51.2; a reader that stopped matching reads none.
		minimum: 2500,
		// 1587 at swc's pinned commit carry the output swc's port records.
		minimumRival: 1500
	},
	{
		name: "terser input",
		submodule: "test/external/terser",
		directory: path.join(referenceDir, "test/input"),
		groups: groupByDirectory(
			path.join(referenceDir, "test/input"),
			0,
			() => true
		),
		read: readWholeFile,
		optionSets: Object.keys(OPTION_SETS),
		minimum: 30
	},
	{
		name: "test262",
		submodule: "test/external/test262-cases",
		directory: path.join(externalDir, "test262-cases/test"),
		groups: groupByDirectory(
			path.join(externalDir, "test262-cases/test"),
			2,
			(file) =>
				!file.includes("_FIXTURE") &&
				!file.includes(`${path.sep}harness${path.sep}`)
		),
		read: readTest262File,
		optionSets: ["the default minimizer's options", "printing alone"],
		minimum: 50000,
		// Conformance tests of syntax, not of size, and fifty thousand of them.
		withoutOxc: true
	},
	{
		name: "swc minifier",
		submodule: "test/external/swc",
		directory: swcTestsDir,
		// Each test's input, the real libraries and projects swc measures itself
		// on, and not the port of terser's own tests the first corpus reads.
		groups: groupByDirectory(swcTestsDir, 2, (file) => {
			const [area, next] = path.relative(swcTestsDir, file).split(path.sep);
			if (area === "terser") return false;
			if (area === "benches-full") return true;
			if (area === "projects") return next === "files";
			return path.basename(file) === "input.js";
		}),
		read: readSwcTest,
		optionSets: [
			"its own options",
			"the default minimizer's options",
			"printing alone"
		],
		// 940 at the pinned commit, 908 of them under a config of their own; a
		// reader that stopped finding configs up the tree reads 219.
		minimum: 900,
		minimumOwn: 900,
		// Its own options are cut to what terser reads, so terser refusing one
		// is the reader letting a key through.
		ownOptionsKnown: true,
		// Each names `defaults`, as swc reads a config that leaves it unnamed.
		ownDefaultsNamed: true
	},
	{
		name: "swc exec",
		submodule: "test/external/swc",
		directory: swcTestsDir,
		groups: () => [
			{ name: "exec.rs", files: [path.join(swcTestsDir, "exec.rs")] }
		],
		read: readSwcExecTests,
		optionSets: [
			"its own options",
			"the default minimizer's options",
			"printing alone"
		],
		// 502 at the pinned commit: every test but two with harnesses of their own.
		minimum: 500,
		minimumOwn: 500,
		ownOptionsKnown: true,
		ownDefaultsNamed: true
	},
	{
		name: "swc mangle",
		submodule: "test/external/swc",
		directory: swcTestsDir,
		groups: () => [
			{ name: "mangle.rs", files: [path.join(swcTestsDir, "mangle.rs")] }
		],
		read: readSwcMangleTests,
		optionSets: ["its own options", "the default minimizer's options"],
		// 10 at the pinned commit.
		minimum: 9,
		minimumOwn: 9,
		ownOptionsKnown: true
	},
	{
		name: "oxc minifier",
		submodule: "test/external/oxc",
		directory: oxcTestsDir,
		groups: () =>
			listRustFiles(oxcTestsDir).map((file) => ({
				name: path.relative(oxcTestsDir, file).split(path.sep).join("/"),
				files: [file]
			})),
		read: readOxcTests,
		optionSets: ["the default minimizer's options", "printing alone"],
		// 7553 at the pinned commit, its TypeScript left out.
		minimum: 7000
	}
];

const KEPT_BY_MANGLE_ALONE =
	"the case keeps names through its mangle options alone, which this set does not read, so `.name` reads the mangled name";

/**
 * Sources whose output misprints under a set as terser's does, each with why
 * that is not a defect; an entry that starts printing right fails until retired.
 * @type {Record<string, string>}
 */
const INHERITED = {
	"swc exec: terser_pure_getters_impure_getter_2 (its own options)":
		"the case's own `pure_getters: true` takes a getter as running nothing, so its `console.log` goes, as terser's own test expects",
	"swc exec: terser_pure_funcs_issue_3065_3 (its own options)":
		"the case's own `pure_funcs: [\"debug\"]` takes the call as running nothing, so `debug`'s `console.log` goes, as terser's own test expects",
	"swc exec: terser_pure_funcs_issue_3065_4 (its own options)":
		"the case's own `pure_funcs: [\"debug\"]` takes the call as running nothing, so `debug`'s `console.log` goes, as terser's own test expects",
	"swc minifier: fixture/issues/do-while-false-terminal-jump/condition-exceptions/input.js (the default minimizer's options)":
		"by default a class nobody reads is taken to extend a constructor, as swc takes it where its static blocks hold no loop; `pure_conversions: false` keeps it",
	"swc minifier: fixture/issues/12606/runtime/input.js (the default minimizer's options)":
		KEPT_BY_MANGLE_ALONE,
	"swc minifier: fixture/issues/12735/mangle-keep-fnames/input.js (its own options)":
		"the case keeps function names through its mangle options alone, so the compressor, as terser's, writes a function declaration used once as an anonymous function where it is assigned",
	"swc minifier: fixture/issues/12735/mangle-keep-fnames/input.js (the default minimizer's options)":
		KEPT_BY_MANGLE_ALONE,
	"swc minifier: fixture/keep-classnames-self-references/input.js (the default minimizer's options)":
		KEPT_BY_MANGLE_ALONE,
	"swc minifier: fixture/keep-classnames-shorthand-self-references/destructuring-assignment/input.js (the default minimizer's options)":
		KEPT_BY_MANGLE_ALONE,
	"swc minifier: fixture/keep-classnames-shorthand-self-references/destructuring-default/input.js (the default minimizer's options)":
		KEPT_BY_MANGLE_ALONE,
	"swc minifier: fixture/keep-classnames-shorthand-self-references/method-reassignment/input.js (the default minimizer's options)":
		KEPT_BY_MANGLE_ALONE,
	"swc minifier: fixture/keep-classnames-shorthand-self-references/static-block/input.js (the default minimizer's options)":
		KEPT_BY_MANGLE_ALONE,
	"swc minifier: fixture/keep-classnames-shorthand-self-references/static-field/input.js (the default minimizer's options)":
		KEPT_BY_MANGLE_ALONE
};

/**
 * By corpus, how many times terser's gzip total webpack's outputs may gzip to
 * where they still gzip bigger, a ratio one zlib gives both sides of: no run
 * may grow it, and one no longer bigger retires it. Lower it as a run shrinks it.
 * @type {Record<string, number>}
 */
const TERSER_TOTAL_BUDGET = {};

/* cspell:disable */
/**
 * Parse errors the reference answers with where the spec allows the source,
 * each with what makes it legal: webpack reads these and prints, and the output
 * is still run against what the test says it prints. A message the reference
 * stops answering with fails until retired.
 * @type {Record<string, string>}
 */
const REFUSED_BY_REFERENCE = {
	"Label a defined twice":
		"a class static block starts a new label set, as a function body does, so a label may be declared again inside one",
	"Escaped characters are not allowed in keywords":
		"an escape is allowed anywhere in an identifier name; only a keyword read as one may not hold it",
	"Unexpected token: punc ())":
		"an argument list may end in a comma, `import()`'s included",
	"Unexpected token: operator (/)":
		"a regular expression may follow any of the spec's white space, which the reference reads as division",
	"Unexpected character '\u1680'":
		"the ogham space mark is white space, which the reference does not read as any",
	"Name expected":
		"`let` is an identifier outside strict mode, so it names a binding and a property",
	"Yield cannot be used as identifier inside generators":
		"a function expression or declaration inside a generator may be named `yield`",
	"Name or string expected": "`export * as default from` names the namespace",
	"Unexpected token: keyword (if)":
		"a class or function exported as the default ends at the semicolon inserted after it",
	"Unexpected token: name (a)":
		"a field named `get` or `set` ends at the semicolon inserted before a generator",
	"Unicode reference out of bounds":
		"a tagged template may hold an escape no cooked value can read, which only its raw text keeps",
	"Unexpected token: keyword (let)":
		"a rest parameter may be named `yield` outside strict mode",
	"Unexpected token: operator (>)":
		"Annex B reads this as the identifier it is, not an operator",
	"Strict mode may not include a with statement":
		"the corpus reads this module as a script, where `with` is allowed",
	'"arguments" is redeclared':
		"a function body may declare `arguments` lexically, shadowing the arguments object",
	'"asd" is redeclared':
		"Annex B leaves a block's function unhoisted where a lexical binding of its name stands",
	'"f" is redeclared':
		"Annex B leaves a block's function unhoisted where a lexical binding of its name stands",
	'"x" is redeclared':
		"a `let` in a `for` head is scoped to the loop, so it may shadow an outer `let`",
	"Cannot convert a BigInt value to a number":
		"terser's compressor throws on a BigInt operation that throws only when it runs",
	// terser reads identifier characters off the running V8's Unicode tables.
	...(!/\p{ID_Start}/u.test("\u088F") && {
		"First identifier char is an invalid identifier char":
			"Unicode 17 adds identifier characters this Node's Unicode tables predate",
		"Invalid escaped identifier char":
			"Unicode 17 adds identifier characters this Node's Unicode tables predate",
		"Unexpected character '\u088F'":
			"Unicode 17 adds identifier characters this Node's Unicode tables predate",
		"Unexpected character '\u1ACF'":
			"Unicode 17 adds identifier characters this Node's Unicode tables predate"
	}),
	"Unexpected token: punc (})":
		"the corpus reads this as a script, where a class field may read a binding named `await`",
	"Unexpected token: punc (;)":
		"the corpus reads this as a script, where a class field may read a binding named `await`",
	"Unexpected token name \u00ABpromise\u00BB, expected punc \u00AB,\u00BB":
		"a module's top-level `await` may stand inside an array literal",
	"Unexpected token name \u00ABasyncProgression\u00BB, expected punc \u00AB,\u00BB":
		"a module's top-level `await` may stand inside a call's arguments",
	"Unexpected token name \u00ABchanged\u00BB, expected punc \u00AB,\u00BB":
		"a module's top-level `await` may stand inside a call's arguments",
	"Unexpected token operator \u00AB=\u00BB, expected punc \u00AB(\u00BB":
		"a field named `get` or `set` with an escape in it ends at the semicolon inserted after it"
};

// terser's parse options for what is not a program in the spec's sense: an
// expression alone, TypeScript, and a stricter reading than the spec's.
const DROPPED_PARSE_OPTIONS = [
	"expression",
	"experimental_typescript",
	"strict"
];

const PRIVATE_UNDECLARED =
	"a private name must be declared by a class enclosing it (AllPrivateIdentifiersValid)";
const SETTER_ARITY = "a setter has exactly one parameter";
const EXPORT_RESERVED =
	"an export with no `from` names a binding, which a reserved word cannot be";
const DUPLICATE_EXPORT = "a module exports each name once";
const NEW_TARGET =
	"`new.target` is only allowed inside a function or static block";
const PARAMETER_CLASH =
	"a parameter list with a pattern may not bind a name twice, sloppy or not";
const REDECLARED =
	"a lexical binding, an import's included, may not share a name in its scope";
const SUPER_OUTSIDE = "`super` is only allowed inside a method";
const AWAIT_IN_SCRIPT = "top-level `await` is only allowed in a module";
const USING_IN_SCRIPT =
	"`using` may not be declared at the top level of a script";
const AUTO_ACCESSOR =
	"`accessor` fields are a proposal; the spec reads `accessor` as a field name, which a name may not follow";
const INVALID_PATTERN =
	"a regular expression literal must hold a valid pattern";
const FOR_OF_SEQUENCE =
	"the right of `for…of` is an AssignmentExpression, never a comma sequence";

/**
 * Sources webpack refuses where the reference reads them, each with the rule
 * the source breaks: webpack reads with its own parser alone, as the spec has
 * it. A source no longer refused fails until retired.
 * @type {Record<string, string>}
 */
const REFUSED_BY_WEBPACK = {
	"oxc minifier: ecmascript/may_have_side_effects.rs:closure_compiler_tests:356c6931":
		SUPER_OUTSIDE,
	"oxc minifier: ecmascript/may_have_side_effects.rs:test_class_expression:307b737b":
		AUTO_ACCESSOR,
	"oxc minifier: ecmascript/may_have_side_effects.rs:test_class_expression:65c76813":
		AUTO_ACCESSOR,
	"oxc minifier: ecmascript/may_have_side_effects.rs:test_class_expression:d13726c2":
		AUTO_ACCESSOR,
	"oxc minifier: ecmascript/may_have_side_effects.rs:test_class_expression:c25bcaeb":
		AUTO_ACCESSOR,
	"oxc minifier: ecmascript/may_have_side_effects.rs:test_class_expression:861375ff":
		AUTO_ACCESSOR,
	"oxc minifier: ecmascript/may_have_side_effects.rs:test_class_expression:e5e35fde":
		AUTO_ACCESSOR,
	"oxc minifier: mangler/property_mangler.rs:rewrites_defaults_class_fields_and_accessors:924d5604":
		AUTO_ACCESSOR,
	"oxc minifier: peephole/remove_unused_declaration.rs:remove_unused_class_declaration:2afd40bb":
		AUTO_ACCESSOR,
	"oxc minifier: peephole/remove_unused_declaration.rs:remove_unused_class_declaration:e5017813":
		AUTO_ACCESSOR,
	"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_class_expression:f6f9d41d":
		AUTO_ACCESSOR,
	"oxc minifier: peephole/remove_unused_expression.rs:remove_unused_class_expression:58ff03dc":
		AUTO_ACCESSOR,
	"oxc minifier: peephole/remove_unused_expression.rs:test_property_write_side_effects:5af693d4":
		AUTO_ACCESSOR,
	"oxc minifier: peephole/remove_unused_private_members.rs:test_remove_unused_private_accessors:d782c9b2":
		AUTO_ACCESSOR,
	"oxc minifier: peephole/remove_unused_private_members.rs:test_remove_unused_private_accessors:ad77658e":
		AUTO_ACCESSOR,
	"oxc minifier: peephole/replace_known_methods.rs:test_fold_regex_source:a1e7aaf5":
		INVALID_PATTERN,
	"oxc minifier: peephole/replace_known_methods.rs:test_fold_regex_source:b15dc347":
		INVALID_PATTERN,
	"oxc minifier: peephole/substitute_alternate_syntax.rs:test_property_key:8fd646b7":
		AUTO_ACCESSOR,
	"oxc minifier: peephole/substitute_alternate_syntax.rs:test_property_key:853a086e":
		AUTO_ACCESSOR,
	"oxc minifier: peephole/substitute_alternate_syntax.rs:test_property_key:d04aa03a":
		AUTO_ACCESSOR,
	"oxc minifier: peephole/substitute_alternate_syntax.rs:test_property_key:d339968e":
		AUTO_ACCESSOR,
	"oxc minifier: peephole/substitute_alternate_syntax.rs:test_property_key:0cb88d8f":
		AUTO_ACCESSOR,
	"oxc minifier: peephole/substitute_alternate_syntax.rs:test_property_key:6755e2dd":
		AUTO_ACCESSOR,
	"oxc minifier: peephole/substitute_alternate_syntax.rs:test_property_key:33c3ebc8":
		AUTO_ACCESSOR,
	"oxc minifier: peephole/substitute_alternate_syntax.rs:test_property_key:0cdfae5d":
		AUTO_ACCESSOR,
	"oxc minifier: peephole/substitute_alternate_syntax.rs:test_property_key:698b1c42":
		AUTO_ACCESSOR,
	"oxc minifier: peephole/substitute_alternate_syntax.rs:test_property_key:31e75e2c":
		AUTO_ACCESSOR,
	"oxc minifier: peephole/substitute_alternate_syntax.rs:test_property_key:9cb323d3":
		AUTO_ACCESSOR,
	"swc minifier: fixture/issues/11133/input.js": REDECLARED,
	"swc minifier: fixture/issues/12797/static-accessor/input.js": AUTO_ACCESSOR,
	"terser compress: class-properties/parens_in": PRIVATE_UNDECLARED,
	"terser compress: class-properties/parens_in_10": PRIVATE_UNDECLARED,
	"terser compress: class-properties/parens_in_11": PRIVATE_UNDECLARED,
	"terser compress: class-properties/parens_in_2": PRIVATE_UNDECLARED,
	"terser compress: class-properties/parens_in_3": PRIVATE_UNDECLARED,
	"terser compress: class-properties/parens_in_4": PRIVATE_UNDECLARED,
	"terser compress: class-properties/parens_in_5": PRIVATE_UNDECLARED,
	"terser compress: class-properties/parens_in_6": PRIVATE_UNDECLARED,
	"terser compress: class-properties/parens_in_7": PRIVATE_UNDECLARED,
	"terser compress: class-properties/parens_in_8": PRIVATE_UNDECLARED,
	"terser compress: class-properties/parens_in_9": PRIVATE_UNDECLARED,
	"terser compress: class-properties/privatein_precedence": PRIVATE_UNDECLARED,
	"terser compress: class-properties/privatein_precedence_2":
		PRIVATE_UNDECLARED,
	"terser compress: class-properties/privatein_precedence_3":
		PRIVATE_UNDECLARED,
	"terser compress: evaluate/unsafe_object_accessor": SETTER_ARITY,
	"terser compress: export/export_default_string": EXPORT_RESERVED,
	"terser compress: export/export_multiple_named_default_string":
		EXPORT_RESERVED,
	"terser compress: export/export_named_string": DUPLICATE_EXPORT,
	"terser compress: export/keyword_invalid_1": EXPORT_RESERVED,
	"terser compress: export/keyword_invalid_2": EXPORT_RESERVED,
	"terser compress: export/keyword_invalid_3": EXPORT_RESERVED,
	"terser compress: harmony/class_statics": SETTER_ARITY,
	"terser compress: harmony/export_from_statement": DUPLICATE_EXPORT,
	"terser compress: harmony/import_statement": REDECLARED,
	"terser compress: harmony/issue_2794_6": FOR_OF_SEQUENCE,
	"terser compress: harmony/new_target": NEW_TARGET,
	"terser compress: issue-12/keep_name_of_setter": SETTER_ARITY,
	"terser compress: parameters/accept_duplicated_parameters_in_non_strict_without_spread_or_default_assignment":
		PARAMETER_CLASH,
	"terser compress: pure_getters/issue_2265_3": SETTER_ARITY,
	"terser compress: reduce_vars/defun_catch_4": REDECLARED,
	"terser compress: reduce_vars/defun_catch_5": REDECLARED,
	"terser compress: super/super_can_be_parsed": SUPER_OUTSIDE,
	"terser compress: toplevel-await/toplevel_await": AWAIT_IN_SCRIPT,
	"terser compress: toplevel-await/toplevel_await_for": AWAIT_IN_SCRIPT,
	"terser compress: using/multiple_using_can_be_joined_with_join_vars":
		USING_IN_SCRIPT,
	"terser compress: using/unused_using_should_be_kept": USING_IN_SCRIPT,
	"terser compress: using/using_basic": USING_IN_SCRIPT,
	"terser compress: using/using_definition_transformer": USING_IN_SCRIPT,
	"terser compress: using/using_multiple": USING_IN_SCRIPT,
	"terser compress: using/using_should_be_kept_with_defaults_unsafe":
		USING_IN_SCRIPT,
	"terser compress: using/using_with_comments": USING_IN_SCRIPT,
	"terser compress: yield/yield_as_identifier_outside_strict_mode": REDECLARED,
	"test262: grammar-field-accessor.js": AUTO_ACCESSOR,
	"test262: private-auto-accessor.js": AUTO_ACCESSOR,
	"test262: public-auto-accessor.js": AUTO_ACCESSOR
};
/* cspell:enable */

// What this run met of the tables above, so an entry it no longer meets fails
// instead of lingering.
/** @type {Set<string>} */
const refusalsSeen = new Set();
/** @type {Set<string>} */
const webpackRefusalsSeen = new Set();
// The gzip sizes of webpack's and terser's outputs, summed per corpus.
/** @type {Record<string, { ours: number, theirs: number }>} */
const terserTotals = {};
// Each `SWC_SMALLER` and `OXC_SMALLER` entry met, as `<table>: <source>`.
/** @type {Set<string>} */
const rivalSmallerSeen = new Set();

/**
 * webpack's minifier as production runs it: one `SourceProcessor` pass reads,
 * mangles, compresses and prints the source, given its options as `jsMinify`
 * gives them, `compress` and `mangle` on where unnamed and `output` read as `format`.
 * @param {string} code the source
 * @param {MinifyOptions} options the options
 * @returns {{ code?: string }} what it wrote
 */
const minify = (code, options) => {
	const { output, ...rest } = options;
	const compress =
		typeof rest.compress === "boolean"
			? rest.compress && {}
			: { ...rest.compress };
	if (compress && compress.ecma === undefined) compress.ecma = rest.ecma;
	return {
		code: new JavascriptMinifier().process(code, {
			.../** @type {JavascriptProcessOptions} */ (rest),
			compress: /** @type {JavascriptProcessOptions["compress"]} */ (compress),
			mangle:
				rest.mangle === undefined || rest.mangle === null ? true : rest.mangle,
			format: { ...rest.format, ...output },
			mode: "minify"
		}).code
	};
};

/**
 * @param {Minify} minifier a minifier
 * @param {string} code the source
 * @param {MinifyOptions} options the options
 * @returns {Promise<Outcome>} what it wrote, or the error it threw
 */
const outcome = async (minifier, code, options) => {
	try {
		return { code: (await minifier(code, options)).code };
	} catch (err) {
		return { error: String(/** @type {Error} */ (err).message) };
	}
};

/**
 * `outcome` of webpack's minifier, its output minified again as many times as
 * `JS_PASSES` asks past the first.
 * @param {Minify} minifier the minifier
 * @param {string} code the source
 * @param {MinifyOptions} options its options
 * @returns {Promise<Outcome>} the last output, or the first pass's error; a later pass's error throws
 */
const outcomeOfPasses = async (minifier, code, options) => {
	const result = await outcome(minifier, code, options);
	const passes = Number(process.env.JS_PASSES || 1);
	if (!Number.isSafeInteger(passes) || passes < 1) {
		throw new Error(
			`JS_PASSES must be a positive integer, not "${process.env.JS_PASSES}"`
		);
	}
	for (let pass = 1; pass < passes && result.code !== undefined; pass++) {
		const again = await outcome(minifier, result.code, options);
		// webpack refusing its own output is a bug, never a source refusal.
		if (again.code === undefined) {
			throw new Error(`pass ${pass + 1} of ${passes}: ${again.error}`);
		}
		result.code = again.code;
	}
	return result;
};

/** @typedef {{ filename: string, input: string, options: OxcMinifyOptions }} OxcJob */

/**
 * The options webpack's printer is given, as oxc spells them.
 * @param {MinifyOptions} options the options
 * @returns {{ filename: string, options: OxcMinifyOptions }} oxc's file name and options
 */
const oxcOptionsOf = (options) => {
	const keepNames = {
		function: Boolean(options.keep_fnames),
		class: Boolean(options.keep_classnames)
	};
	const module = Boolean(options.module);
	return {
		filename: module ? "input.mjs" : "input.js",
		options: {
			module,
			// As webpack's output is compared at ECMAScript 2020, so is oxc's.
			compress: { target: "es2020", keepNames },
			mangle: { toplevel: module, keepNames },
			codegen: { removeWhitespace: true }
		}
	};
};

const oxcBatch = path.resolve(__dirname, "../helpers/oxcMinifyBatch.js");

/**
 * oxc's output for each job, in a process of its own, since a panic in oxc
 * aborts the process it runs in; a batch that aborts is run again job by job.
 * @param {OxcJob[]} jobs the sources and their options
 * @returns {(string | null | Error)[]} each output, null where oxc refused it,
 * or the error where oxc aborted
 */
const minifyAllWithOxc = (jobs) => {
	if (jobs.length === 0) return [];
	const child = spawnSync(process.execPath, [oxcBatch], {
		input: JSON.stringify(jobs),
		maxBuffer: 1024 * 1024 * 1024
	});
	if (child.status === 0) return JSON.parse(child.stdout.toString("utf8"));
	if (jobs.length === 1) {
		return [
			new Error(child.stderr.toString("utf8").split("\n", 2)[1] || "aborted")
		];
	}
	return jobs.flatMap((job) => minifyAllWithOxc([job]));
};

/**
 * @param {string} directory a corpus directory
 * @returns {boolean} whether its submodule is checked out
 */
const isPresent = (directory) =>
	fs.existsSync(directory) && fs.readdirSync(directory).length > 0;

/**
 * @param {string} code a program
 * @returns {{ raw: number, gzip: number }} its size, and gzipped at level 9
 */
const sizeOf = (code) => ({
	raw: Buffer.byteLength(code),
	gzip: zlib.gzipSync(code, { level: 9 }).length
});

/**
 * Where webpack's output stands beside another minifier's: gzip decides, and
 * raw breaks a tie, as `docs/performance.md` weighs a size change.
 * @param {Lead} lead both sizes
 * @returns {Standing} webpack's standing
 */
const standingOf = ({ ours, theirs, oursGzip, theirsGzip }) => {
	const delta = oursGzip !== theirsGzip ? oursGzip - theirsGzip : ours - theirs;
	return delta > 0 ? "worse" : delta < 0 ? "better" : "same";
};

/**
 * @param {Lead[]} leads every comparison with another minifier's output
 * @returns {string} a tally, and a Markdown table each of where webpack's is worse and better
 */
const formatLeads = (leads) => {
	/**
	 * @param {Standing} standing which rows
	 * @returns {string[]} those rows, the most gzip bytes apart first
	 */
	const table = (standing) => [
		"| Source | Rival | Ours | Theirs | Raw more | Gzip more |",
		"| --- | --- | --: | --: | --: | --: |",
		...leads
			.filter((lead) => standingOf(lead) === standing)
			.sort(
				(a, b) =>
					Math.abs(b.oursGzip - b.theirsGzip) -
						Math.abs(a.oursGzip - a.theirsGzip) ||
					Math.abs(b.ours - b.theirs) - Math.abs(a.ours - a.theirs)
			)
			.map(
				(lead) =>
					`| ${lead.source} | ${lead.rival} | ${lead.ours} | ${lead.theirs} | ${
						lead.ours - lead.theirs
					} | ${lead.oursGzip - lead.theirsGzip} |`
			)
	];
	/**
	 * @param {Standing} standing which rows
	 * @returns {number} how many
	 */
	const count = (standing) =>
		leads.filter((lead) => standingOf(lead) === standing).length;
	return [
		"# webpack's output beside another minifier's recorded output",
		"",
		"Both printed alone by webpack's printer; gzip decides, raw breaks a tie.",
		"",
		`Worse: ${count("worse")}, the same: ${count("same")}, better: ${count(
			"better"
		)}.`,
		"",
		"## Worse",
		"",
		...table("worse"),
		"",
		"## Better",
		"",
		...table("better"),
		""
	].join("\n");
};

/**
 * Lists the table entries no part met, so one no longer met fails instead of
 * lingering.
 * @param {Record<string, string[]>} seen what every part met, by table
 * @returns {string[]} the entries to retire
 */
const staleEntries = (seen) => {
	const refusalsSeen = new Set(seen.refusals);
	const webpackRefusalsSeen = new Set(seen.webpackRefusals);
	const rivalSmallerSeen = new Set(seen.rivalSmaller);
	return [
		...Object.keys(REFUSED_BY_REFERENCE)
			.filter((message) => !refusalsSeen.has(message))
			.map((message) => `REFUSED_BY_REFERENCE: ${message}`),
		...Object.keys(REFUSED_BY_WEBPACK)
			.filter((message) => !webpackRefusalsSeen.has(message))
			.map((message) => `REFUSED_BY_WEBPACK: ${message}`),
		...Object.keys(SWC_SMALLER)
			.map((key) => `SWC_SMALLER: ${key}`)
			.filter((entry) => !rivalSmallerSeen.has(entry)),
		...Object.keys(OXC_SMALLER)
			.map((key) => `OXC_SMALLER: ${key}`)
			.filter((entry) => !rivalSmallerSeen.has(entry))
	];
};

describe("JavaScript minifier", () => {
	const [part, parts] = currentPart();
	// Shared by the parts of one jest run, which all have its process as parent.
	const runDir = path.join(
		os.tmpdir(),
		`webpack-minify-corpora-${process.ppid}`
	);

	/** @type {{ reader?: CaseReader, sandbox?: Sandbox }} */
	const loaded = {};
	/** @type {Lead[]} */
	const leads = [];
	// A `-t` filter skips groups, whose table entries then look unmet.
	const groupCounts = { defined: 0, run: 0 };
	const { runInNewContext } = vm;
	// Whether the sandbox also drains promise callbacks: swc's harness runs a
	// whole process, terser's runner captures only what runs synchronously.
	let microtasks = false;

	beforeAll(async () => {
		if (!isPresent(referenceDir)) return;
		// eslint-disable-next-line no-new-func
		const importModule = new Function("specifier", "return import(specifier)");
		/**
		 * @param {string} file a file in the reference checkout
		 * @returns {Promise<TerserModule>} the module
		 */
		const at = (file) =>
			importModule(pathToFileURL(path.join(referenceDir, file)).href);
		// Read for their effect: `minify` reaches `transform` on every node
		// class, and a case's input is printed as terser's runner prints it.
		await at("lib/transform.js");
		await at("lib/scope.js");
		await at("lib/output.js");
		const { minify_sync: minifySync } = await at("lib/minify.js");
		/** @type {Map<string, boolean>} */
		const known = new Map();
		loaded.reader = {
			AST: await at("lib/ast.js"),
			parse: (await at("lib/parse.js")).parse,
			// Whether terser reads a key, as its own `minify` answers: it refuses an
			// options object naming one it does not, and nothing else says so whole.
			knows: (group, key) => {
				const id = `${group}.${key}`;
				let answer = known.get(id);
				if (answer === undefined) {
					try {
						minifySync("0", { [group]: { [key]: undefined } });
						answer = true;
					} catch (err) {
						answer = !/is not a supported option/.test(
							String(/** @type {Error} */ (err).message)
						);
					}
					known.set(id, answer);
				}
				return answer;
			}
		};
		loaded.sandbox = await at("test/sandbox.js");
		vm.runInNewContext = (code, context, options) =>
			runInNewContext(code, context, {
				.../** @type {import("vm").RunningCodeInNewContextOptions} */ (options),
				timeout: RUN_TIMEOUT,
				...(microtasks && { microtaskMode: "afterEvaluate" })
			});
	});

	afterAll(() => {
		vm.runInNewContext = runInNewContext;
		fs.mkdirSync(runDir, { recursive: true });
		const file = path.join(runDir, `${part}.json`);
		fs.writeFileSync(
			`${file}.tmp`,
			JSON.stringify({
				leads,
				complete: groupCounts.run === groupCounts.defined,
				terserTotals,
				seen: {
					refusals: [...refusalsSeen],
					webpackRefusals: [...webpackRefusalsSeen],
					rivalSmaller: [...rivalSmallerSeen]
				}
			})
		);
		fs.renameSync(`${file}.tmp`, file);
		// Parts finish moments apart, so one at a time reads, reports and cleans
		// up; one still waiting after a minute fails rather than hang the run.
		const lockDir = `${runDir}.lock`;
		const pause = new Int32Array(new SharedArrayBuffer(4));
		for (let waited = 0; ; waited += 10) {
			try {
				fs.mkdirSync(lockDir);
				break;
			} catch (err) {
				if (/** @type {NodeJS.ErrnoException} */ (err).code !== "EEXIST") {
					throw err;
				}
				if (waited >= 60000) {
					throw new Error(
						`${lockDir} was held for a minute: remove it if no jest run is using it`,
						{ cause: err }
					);
				}
				Atomics.wait(pause, 0, 0, 10);
			}
		}
		try {
			// The last part already checked everything and removed the results.
			if (!fs.existsSync(runDir)) return;
			aggregate();
		} finally {
			fs.rmSync(lockDir, { recursive: true, force: true });
		}
	});

	/**
	 * Merges every part result present, rewrites the report from them, and once
	 * all parts ran every group, fails on the table entries none of them met.
	 * @returns {void}
	 */
	const aggregate = () => {
		const done = fs
			.readdirSync(runDir)
			.filter((name) => name.endsWith(".json"));
		let complete = done.length === parts;
		/** @type {Lead[]} */
		const allLeads = [];
		/** @type {Record<string, string[]>} */
		const seen = {};
		/** @type {Record<string, { ours: number, theirs: number }>} */
		const totals = {};
		for (const name of done) {
			const result = JSON.parse(
				fs.readFileSync(path.join(runDir, name), "utf8")
			);
			allLeads.push(...result.leads);
			if (!result.complete) complete = false;
			for (const [name, { ours, theirs }] of Object.entries(
				/** @type {Record<string, { ours: number, theirs: number }>} */ (
					result.terserTotals
				)
			)) {
				const total = totals[name] || (totals[name] = { ours: 0, theirs: 0 });
				total.ours += ours;
				total.theirs += theirs;
			}
			for (const [table, entries] of Object.entries(
				/** @type {Record<string, string[]>} */ (result.seen)
			)) {
				(seen[table] = seen[table] || []).push(...entries);
			}
		}
		// Rewritten by every part, as a filter can leave a part with no test to run.
		const report = process.env.JS_MINIFY_REPORT;
		if (report) fs.writeFileSync(report, formatLeads(allLeads));
		if (done.length === parts) {
			fs.rmSync(runDir, { recursive: true, force: true });
		}
		// Run alone or filtered, a part cannot tell which entries the others meet.
		const stale = complete ? staleEntries(seen) : [];
		if (stale.length > 0) {
			throw new Error(
				`List no difference the reference no longer makes:\n${stale.join("\n")}`
			);
		}
		/** @type {string[]} */
		const bigger = [];
		for (const [name, { ours, theirs }] of complete
			? Object.entries(totals)
			: []) {
			const budget = Object.prototype.hasOwnProperty.call(
				TERSER_TOTAL_BUDGET,
				name
			)
				? TERSER_TOTAL_BUDGET[name]
				: undefined;
			if (ours > theirs && (budget === undefined || ours > theirs * budget)) {
				bigger.push(
					`${name}: ${ours} B gzip, against terser's ${theirs} B, ${(
						ours / theirs
					).toFixed(4)} times it${
						budget === undefined ? "" : ` where the budget is ${budget}`
					}`
				);
			} else if (ours <= theirs && budget !== undefined) {
				bigger.push(
					`${name}: ${ours} B gzip, no bigger than terser's ${theirs} B now: retire it from TERSER_TOTAL_BUDGET`
				);
			}
		}
		if (bigger.length > 0) {
			throw new Error(
				`Corpora whose outputs gzip bigger than terser's in total:\n${bigger.join(
					"\n"
				)}`
			);
		}
	};

	it("should run only the node_version ranges it can read", () => {
		const major = Number(process.versions.node.split(".", 1)[0]);
		expect(nodeSatisfies(`>=${major}`)).toBe(true);
		expect(nodeSatisfies(`>= ${major}`)).toBe(true);
		expect(nodeSatisfies(`>=${major}.0.0`)).toBe(true);
		expect(nodeSatisfies(`>=${major + 1}`)).toBe(false);
		expect(() => nodeSatisfies(`^${major}`)).toThrow(/Unsupported/);
	});

	/**
	 * @param {Stdout} stdout what a source prints
	 * @param {string} code a program
	 * @returns {string | Error} what it prints, or the error it throws
	 */
	const run = (stdout, code) => {
		const { run_code: runCode } =
			/** @type {NonNullable<typeof loaded.sandbox>} */ (loaded.sandbox);
		microtasks = Boolean(stdout.microtasks);
		try {
			return runCode(code, stdout.prepend);
		} finally {
			microtasks = false;
		}
	};

	/**
	 * What a source's input prints, where the sandbox can tell: an input that
	 * prints nothing or throws where it should print says nothing to hold to.
	 * @param {Stdout} stdout what a source prints
	 * @returns {{ expected?: string | Error, disagrees?: string }} the answer
	 */
	const expectedOf = (stdout) => {
		const { same_stdout: sameStdout } =
			/** @type {NonNullable<typeof loaded.sandbox>} */ (loaded.sandbox);
		const printed = run(stdout, stdout.input);
		// terser's runner holds an output to whatever its input does, a throw or
		// silence included; swc's harness needs the input to print.
		if (stdout.expected === true) {
			return stdout.strict || (typeof printed === "string" && printed !== "")
				? { expected: printed }
				: {};
		}
		if (sameStdout(stdout.expected, printed)) {
			return { expected: stdout.expected };
		}
		// swc's harness runs a whole Node process, with `process` and timers,
		// where terser's sandbox has neither: only terser's own cases must agree.
		return stdout.strict
			? {
					disagrees: `the input prints ${String(printed)}, not ${String(
						stdout.expected
					)}`
				}
			: {};
	};

	for (const corpus of CORPORA) {
		describe(corpus.name, () => {
			if (!isPresent(corpus.directory)) {
				if (part !== 1) return;

				it(`submodule not initialized (run \`git submodule update --init --depth 1 ${corpus.submodule}\`)`, () => {
					// No-op: each corpus is an optional git submodule.
				});

				return;
			}
			const allGroups = corpus.groups();

			if (part === 1) {
				it("should read every source the corpus holds", () => {
					const reader = /** @type {CaseReader} */ (loaded.reader);
					let count = 0;
					let own = 0;
					let defaultsUnnamed = 0;
					let runnable = 0;
					let rivals = 0;
					for (const { files } of allGroups) {
						for (const file of files) {
							for (const source of corpus.read(file, reader)) {
								count++;
								if (source.own) own++;
								if (source.stdout) runnable++;
								if (source.rival) rivals++;
								if (
									source.own &&
									source.own.compress &&
									source.own.compress.defaults === undefined
								) {
									defaultsUnnamed++;
								}
							}
						}
					}
					expect(count).toBeGreaterThan(corpus.minimum);
					if (corpus.minimumOwn !== undefined) {
						expect(own).toBeGreaterThan(corpus.minimumOwn);
					}
					if (corpus.minimumRun !== undefined) {
						expect(runnable).toBeGreaterThan(corpus.minimumRun);
					}
					// Rivals are read from swc's checkout, which another corpus may run without.
					if (corpus.minimumRival !== undefined && isPresent(swcTestsDir)) {
						expect(rivals).toBeGreaterThan(corpus.minimumRival);
					}
					if (corpus.ownDefaultsNamed) {
						expect(defaultsUnnamed).toBe(0);
					}
				});
			}

			groupCounts.defined += allGroups.length;
			for (const group of allGroups) {
				it(
					`should run as the input does, no bigger than the reference: ${
						group.name || "."
					}`,
					async () => {
						groupCounts.run++;

						const reference = require("terser");

						const reader = /** @type {CaseReader} */ (loaded.reader);
						/** @type {string[]} */
						const differences = [];
						/**
						 * Holds webpack's output to another minifier's, both printed alone
						 * by webpack's printer without comments, which extracting licenses
						 * decides, and with shorthand properties, which ECMAScript 5 lacks:
						 * no bigger, unless the table lists why.
						 * @param {Source} source the source both minified
						 * @param {{ name: string, code: string }} rival its output
						 * @param {string} code webpack's output
						 * @param {Record<string, string>} table sources listed as bigger
						 * @param {string} tableName the table's name
						 * @returns {Promise<void>} once compared
						 */
						const compareWithRival = async (
							source,
							rival,
							code,
							table,
							tableName
						) => {
							const printing = {
								compress: false,
								mangle: false,
								module: source.module,
								format: { comments: false, shorthand: true }
							};
							const theirs = await outcome(minify, rival.code, printing);
							const mine = await outcome(minify, code, printing);
							if (theirs.code === undefined || mine.code === undefined) return;
							const oursSize = sizeOf(mine.code);
							const theirsSize = sizeOf(theirs.code);
							/** @type {Lead} */
							const lead = {
								source: `${corpus.name}: ${source.name}`,
								rival: rival.name,
								ours: oursSize.raw,
								theirs: theirsSize.raw,
								oursGzip: oursSize.gzip,
								theirsGzip: theirsSize.gzip
							};
							leads.push(lead);
							const worse = standingOf(lead) === "worse";
							const listed = Object.prototype.hasOwnProperty.call(
								table,
								lead.source
							);
							if (listed) rivalSmallerSeen.add(`${tableName}: ${lead.source}`);
							if (worse && !listed) {
								differences.push(
									`${lead.source} is bigger than ${lead.rival}'s output: ${lead.ours} raw, ${lead.oursGzip} gzip, against ${lead.theirs} raw, ${lead.theirsGzip} gzip`
								);
							} else if (!worse && listed) {
								differences.push(
									`${lead.source} is no bigger than ${lead.rival}'s output now: retire it from ${tableName}`
								);
							}
						};
						const allSources = group.files.flatMap((file) =>
							corpus.read(file, reader)
						);
						// `--parts=<n>`: each part claims the next chunk of sources no other part
						// took, so one that ends its chunks early takes more and the parts end
						// together; a chunk is minified by oxc in one batch.
						for (
							let start = 0;
							start < allSources.length;
							start += CLAIM_SIZE
						) {
							if (!claimInPart(`${corpus.name}/${group.name}/${start}`)) {
								continue;
							}
							const sources = allSources.slice(start, start + CLAIM_SIZE);
							const oxcSet = "the default minimizer's options";
							// webpack's minimizer reads `ecma` off `output.environment`, 2020 for a
							// modern target, which oxc's output assumes too.
							const oxcEcma = 2020;
							/** @type {Map<Source, string | null | Error>} */
							const oxcOutputs = new Map();
							if (!corpus.withoutOxc && corpus.optionSets.includes(oxcSet)) {
								const jobs = sources.map((source) => ({
									input: source.input,
									...oxcOptionsOf(
										/** @type {MinifyOptions} */ (OPTION_SETS[oxcSet](source))
									)
								}));
								const outputs = minifyAllWithOxc(jobs);
								for (const [i, source] of sources.entries()) {
									oxcOutputs.set(source, outputs[i]);
								}
							}
							for (const source of sources) {
								const expectation = source.stdout
									? expectedOf(source.stdout)
									: {};
								if (expectation.disagrees) {
									differences.push(`${source.name}: ${expectation.disagrees}`);
								}
								/** @type {Map<string, string | undefined>} */
								const verdicts = new Map();
								for (const setName of corpus.optionSets) {
									const optionsFor = OPTION_SETS[setName];
									const options = optionsFor(source);
									if (!options) continue;
									const theirs = await outcome(
										reference.minify,
										source.input,
										withoutLayout(options)
									);
									const ours = await outcomeOfPasses(
										minify,
										source.input,
										/** @type {MinifyOptions} */ (optionsFor(source))
									);
									// A case reading its source with a parser option webpack's
									// parser has no counterpart for holds nothing of webpack's.
									if (
										ours.error !== undefined &&
										DROPPED_PARSE_OPTIONS.some(
											(name) =>
												ours.error === `\`${name}\` is not a supported option`
										)
									) {
										continue;
									}
									if (
										corpus.ownOptionsKnown &&
										setName === "its own options" &&
										theirs.error !== undefined &&
										/is not a supported option/.test(theirs.error)
									) {
										differences.push(
											`${source.name} (${setName})\n\tterser refused an option: ${theirs.error}`
										);
									}
									const { expected } = expectation;
									// Run where the case says what it prints: under its own options
									// always, under another set unless it opts out, and never as a
									// module where it is a script, since a module is strict.
									const runs =
										expected !== undefined &&
										(setName === "its own options" ||
											(source.reminify !== false &&
												!(options.module && !source.module)));
									/**
									 * @param {string} code an output
									 * @returns {string | undefined} how it misprints, if it does
									 */
									const misprint = (code) => {
										const { same_stdout: sameStdout } =
											/** @type {NonNullable<typeof loaded.sandbox>} */ (
												loaded.sandbox
											);
										const stdout = /** @type {Stdout} */ (source.stdout);
										const wanted = /** @type {string | Error} */ (expected);
										let actual = run(stdout, code);
										// A throw of the expected kind passes whatever its message says
										// as terser's runner reminifies, and anywhere for a callee that is
										// not a function, which V8 names as written and folding rewrites.
										if (
											typeof wanted !== "string" &&
											typeof actual !== "string" &&
											wanted.name === actual.name &&
											(setName !== "its own options" ||
												(wanted.message.endsWith(" is not a function") &&
													actual.message.endsWith(" is not a function")))
										) {
											actual = wanted;
										}
										return sameStdout(wanted, actual)
											? undefined
											: `\n\toutput:   ${code}\n\texpected: ${String(
													wanted
												)}\n\tprinted:  ${String(actual)}`;
									};
									const key = `${corpus.name}: ${source.name} (${setName})`;
									if (
										(theirs.error === undefined) !==
										(ours.error === undefined)
									) {
										const webpackRefusal =
											ours.error !== undefined
												? `${corpus.name}: ${source.name}`
												: undefined;
										const refused =
											typeof theirs.error === "string" &&
											Object.prototype.hasOwnProperty.call(
												REFUSED_BY_REFERENCE,
												theirs.error
											);
										if (
											webpackRefusal !== undefined &&
											Object.prototype.hasOwnProperty.call(
												REFUSED_BY_WEBPACK,
												webpackRefusal
											)
										) {
											webpackRefusalsSeen.add(webpackRefusal);
										} else if (webpackRefusal !== undefined && source.invalid) {
											// The corpus says the source is not JavaScript.
										} else if (
											webpackRefusal !== undefined &&
											options.module &&
											!source.module
										) {
											// A script read as a module is strict, which terser's parser
											// does not hold it to.
										} else if (refused) {
											refusalsSeen.add(/** @type {string} */ (theirs.error));
										} else {
											differences.push(
												`${
													source.name
												} (${setName}) refused by one minifier alone\n\treference: ${JSON.stringify(
													theirs
												)}\n\twebpack:   ${JSON.stringify(ours)}`
											);
										}
									} else if (
										theirs.code !== undefined &&
										ours.code !== undefined
									) {
										const total =
											terserTotals[corpus.name] ||
											(terserTotals[corpus.name] = { ours: 0, theirs: 0 });
										total.ours += sizeOf(ours.code).gzip;
										total.theirs += sizeOf(theirs.code).gzip;
									}
									if (runs && ours.code !== undefined) {
										let wrong = verdicts.get(ours.code);
										if (!verdicts.has(ours.code)) {
											wrong = misprint(ours.code);
											verdicts.set(ours.code, wrong);
										}
										const inherited = Object.prototype.hasOwnProperty.call(
											INHERITED,
											key
										);
										if (wrong !== undefined && !inherited) {
											differences.push(`${key} prints differently${wrong}`);
										} else if (wrong === undefined && inherited) {
											differences.push(
												`${key} prints what it should now: retire it from INHERITED`
											);
										}
									}
									if (
										source.rival &&
										setName === "its own options" &&
										ours.code !== undefined
									) {
										await compareWithRival(
											source,
											source.rival,
											ours.code,
											SWC_SMALLER,
											"SWC_SMALLER"
										);
									}
									const oxc = oxcOutputs.get(source);
									const oxcKey = `${corpus.name}: ${source.name}`;
									if (oxc instanceof Error && setName === oxcSet) {
										if (
											Object.prototype.hasOwnProperty.call(OXC_SMALLER, oxcKey)
										) {
											rivalSmallerSeen.add(`OXC_SMALLER: ${oxcKey}`);
										} else {
											differences.push(`${oxcKey} aborts oxc: ${oxc.message}`);
										}
									} else if (
										typeof oxc === "string" &&
										setName === oxcSet &&
										ours.code !== undefined &&
										// A smaller output that prints wrong is no lead to follow.
										!(expected !== undefined && runs && misprint(oxc))
									) {
										const plain = /** @type {MinifyOptions} */ (
											optionsFor(source)
										);
										// As webpack's minimizer passes it, to the compressor too.
										const modern = await outcomeOfPasses(minify, source.input, {
											...plain,
											ecma: oxcEcma,
											compress: plain.compress && {
												.../** @type {CompressOptions} */ (plain.compress),
												ecma: oxcEcma
											}
										});
										if (modern.code === undefined) {
											differences.push(
												`${source.name} (${setName}, ecma ${oxcEcma}) failed: ${modern.error}`
											);
										}
										const modernCode =
											modern.code === undefined ? ours.code : modern.code;
										const wrong =
											runs && modernCode !== ours.code
												? misprint(modernCode)
												: undefined;
										if (wrong !== undefined) {
											differences.push(
												`${source.name} (${setName}, ecma ${oxcEcma}) prints differently${wrong}`
											);
										}
										await compareWithRival(
											source,
											{ name: "oxc", code: oxc },
											modernCode,
											OXC_SMALLER,
											"OXC_SMALLER"
										);
									}
								}
							}
						}

						expect(differences).toEqual([]);
					},
					GROUP_TIMEOUT
				);
			}
		});
	}
});
