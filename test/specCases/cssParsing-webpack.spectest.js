"use strict";

// Compiles every css-parsing-tests input as a webpack CSS entry to confirm the
// full pipeline (parse, AST, handle, generate) handles the corpus without
// crashing, in both development and production mode. One test per input per mode
// reports the result; the builds run once in beforeAll, batched into shared
// in-memory compilations. @import/url() extraction is off so nothing needs to
// resolve — the point is that webpack handles malformed input without crashing
// or throwing an internal exception. (Mirrors html5lib.spectest.js;
// only fixture loading and the entry type differ.)

const fs = require("fs");
const path = require("path");
const { Volume, createFsFromVolume } = require("memfs");
const webpack = require("../..");
const { getColorNameToRgb } = require("../../lib/css/data");
const { SourceProcessor } = require("../../lib/css/syntax");
const {
	A,
	NodeType,
	parseABlocksContents,
	parseAComponentValue,
	parseADeclaration,
	parseAListOfComponentValues,
	parseARule,
	parseAStylesheet
} = require("../../lib/css/syntax-parser");
const expectNoDeprecations = require("../helpers/expectNoDeprecations");
const {
	serializeComponentValue,
	serializeComponentValues,
	serializeDeclaration,
	serializeRules,
	serializeStylesheet
} = require("../helpers/serializeCssTree");
const { isInPart } = require("../helpers/testParts");

/** @import { Configuration, InputFileSystem, OutputFileSystem, Stats, StatsError } from "../../" */
/** @import { UpstreamValue as CorpusValue } from "../helpers/serializeCssTree.js" */

const casesDir = path.resolve(__dirname, "../external/css-parsing-tests");
/** @typedef {NonNullable<Configuration["mode"]>} Mode */

/** @type {Mode[]} */
const MODES = ["development", "production"];
// A graceful webpack error/warning on malformed input is fine; an internal
// exception leaking through (parser/generator bug) is not.
const INTERNAL =
	/TypeError|RangeError|Cannot read|is not a function|Maximum call stack|of undefined|of null/;
const BATCH = 400;

/**
 * @returns {{ id: string, input: string }[]} every input (handles the `stylesheet_bytes` shape)
 */
const loadCases = () => {
	/** @type {{ id: string, input: string }[]} */
	const cases = [];
	for (const file of fs.readdirSync(casesDir)) {
		if (!file.endsWith(".json")) continue;
		const data = JSON.parse(fs.readFileSync(path.join(casesDir, file), "utf8"));
		let index = 0;
		// The suite is a flat [input, expected, …] array; inputs are even-indexed.
		for (const [i, value] of data.entries()) {
			if (i % 2 !== 0) continue;
			let input;
			if (typeof value === "string") {
				input = value;
			} else if (value && typeof value.css_bytes === "string") {
				input = value.css_bytes;
			} else {
				continue;
			}
			cases.push({ id: `${file} #${index}`, input });
			index++;
		}
	}
	return cases;
};

/**
 * Compile a batch of inputs as separate CSS entries in one compilation.
 * @param {string[]} inputs CSS sources
 * @param {Mode} mode webpack mode
 * @returns {Promise<Map<number, string[]>>} internal-error messages keyed by entry index
 */
const buildBatch = (inputs, mode) =>
	new Promise((resolve) => {
		const mfs = createFsFromVolume(new Volume());
		mfs.mkdirSync("/src", { recursive: true });
		/** @type {Record<string, string>} */
		const entry = {};
		for (const [i, input] of inputs.entries()) {
			mfs.writeFileSync(`/src/c${i}.css`, input);
			entry[`c${i}`] = `./c${i}.css`;
		}
		const compiler = webpack({
			context: "/src",
			mode,
			entry,
			output: {
				path: "/out",
				filename: "[name].js",
				cssFilename: "[name].css"
			},
			target: "web",
			experiments: { css: true },
			module: { parser: { css: { import: false, url: false } } }
		});
		compiler.inputFileSystem = /** @type {InputFileSystem} */ (mfs);
		compiler.outputFileSystem = /** @type {OutputFileSystem} */ (mfs);
		compiler.run((err, stats) => {
			/** @type {Map<number, string[]>} */
			const internalByEntry = new Map();
			/**
			 * @param {number} i entry index
			 * @param {string} line message
			 */
			const add = (i, line) => {
				const lines = internalByEntry.get(i);
				if (lines) lines.push(line);
				else internalByEntry.set(i, [line]);
			};
			if (err) {
				// Compiler-level throw can't be attributed to one entry; mark all.
				const line = String(err.message).split("\n", 1)[0].slice(0, 160);
				for (const i of inputs.keys()) add(i, line);
				resolve(internalByEntry);
				return;
			}
			const json = /** @type {Stats} */ (stats).toJson({
				errors: true,
				warnings: true
			});
			for (const item of [
				.../** @type {StatsError[]} */ (json.errors),
				.../** @type {StatsError[]} */ (json.warnings)
			]) {
				if (!INTERNAL.test(item.message)) continue;
				const line = item.message.split("\n", 1)[0].slice(0, 160);
				const match = /c(\d+)\.css/.exec(item.moduleName || "");
				if (match) add(Number(match[1]), line);
				else for (const i of inputs.keys()) add(i, line);
			}
			compiler.close(() => resolve(internalByEntry));
		});
	});

// Each part of a `--parts` run builds its own share of the inputs.
const cases =
	fs.existsSync(casesDir) && fs.readdirSync(casesDir).length > 0
		? loadCases().filter((c) => isInPart(c.id))
		: [];

expectNoDeprecations();

describe("css-parsing-tests webpack build", () => {
	/** @type {Map<string, Map<string, string[]>>} */
	const internalByMode = new Map();

	beforeAll(async () => {
		for (const mode of MODES) {
			/** @type {Map<string, string[]>} */
			const byId = new Map();
			/** @type {{ id: string, input: string }[]} */
			let pending = [];
			const flush = async () => {
				const inputs = Array.from(pending, (c) => c.input);
				const internalByEntry = await buildBatch(inputs, mode);
				for (const [k, c] of pending.entries()) {
					byId.set(c.id, internalByEntry.get(k) || []);
				}
				pending = [];
			};
			for (const c of cases) {
				pending.push(c);
				if (pending.length === BATCH) await flush();
			}
			if (pending.length > 0) await flush();
			internalByMode.set(mode, byId);
		}
	}, 600000);

	if (cases.length === 0) {
		it("submodule not initialized (run `git submodule update --init test/external/css-parsing-tests`)", () => {
			// No-op: the conformance data is an optional git submodule.
		});

		return;
	}

	for (const mode of MODES) {
		for (const { id } of cases) {
			it(`${id} (${mode})`, () => {
				const byId = /** @type {Map<string, string[]>} */ (
					internalByMode.get(mode)
				);
				expect(byId.get(id)).toEqual([]);
			});
		}
	}
});

// The suite above says the pipeline survives the corpus; this one says the parser
// reads it the way the corpus says to. `blocks_contents.json` settles the one
// decision with no other oracle: `<ident>:<value>` as declaration or rule.
describe("css-parsing-tests block contents", () => {
	const file = path.join(casesDir, "blocks_contents.json");
	if (!fs.existsSync(file)) {
		it("submodule not initialized (run `git submodule update --init test/external/css-parsing-tests`)", () => {
			// No-op: the conformance data is an optional git submodule.
		});

		return;
	}
	const data = JSON.parse(fs.readFileSync(file, "utf8"));

	/**
	 * What the corpus says each top-level item is, minus the `error` entries —
	 * an invalid declaration is dropped rather than materialized.
	 * @param {CorpusValue[][]} items the corpus's expected list
	 * @returns {string[]} one entry per item the parser has to produce
	 */
	const expected = (items) =>
		items
			.filter((item) => item[0] !== "error")
			.map((item) => {
				if (item[0] === "declaration") return `declaration ${item[1]}`;
				return item[0] === "at-rule" ? `at-rule ${item[1]}` : "qualified rule";
			});

	/**
	 * The same, as the parser reads it. The two lists come back split, so they
	 * are merged on source position to compare as one sequence.
	 * @param {string} source a block's contents
	 * @returns {string[]} one entry per top-level item
	 */
	const actual = (source) => {
		const { decls, rules } = parseABlocksContents(source);
		const items = [
			...decls.map((d) => ({
				at: A.start(d),
				text: `declaration ${A.name(d)}`
			})),
			...rules.map((r) => ({
				at: A.start(r),
				text:
					A.type(r) === NodeType.AtRule
						? `at-rule ${A.name(r)}`
						: "qualified rule"
			}))
		];
		items.sort((one, other) => one.at - other.at);
		return items.map((item) => item.text);
	};

	for (let i = 0; i < data.length; i += 2) {
		const source = data[i];
		if (typeof source !== "string") continue;
		const want = expected(data[i + 1]);

		it(`reads ${JSON.stringify(source)} as ${
			want.join(" + ") || "nothing"
		}`, () => {
			expect(actual(source)).toEqual(want);
		});
	}
});

// The corpus states each color as CSSOM serializes it, which is not what a
// minifier writes — so this compares webpack's reading of the input against its
// reading of that serialization, and only where both resolved to sRGB.
describe("css-parsing-tests colors", () => {
	const files = fs.existsSync(casesDir)
		? fs.readdirSync(casesDir).filter((f) => f.startsWith("color"))
		: [];
	if (files.length === 0) {
		it("submodule not initialized (run `git submodule update --init test/external/css-parsing-tests`)", () => {
			// No-op: the conformance data is an optional git submodule.
		});

		return;
	}

	/**
	 * @param {string} color a color
	 * @returns {string} what the minifier writes for it
	 */
	const fold = (color) =>
		new SourceProcessor()
			.process(`a{color:${color}}`, { mode: "minify" })
			.code.slice(8, -1);

	/**
	 * @param {string} folded what the minifier wrote
	 * @returns {string | null} the same color as `#rrggbb`, or null if it is not sRGB
	 */
	const canonical = (folded) => {
		const named = getColorNameToRgb().get(folded);
		if (named !== undefined) return `#${named.toString(16).padStart(6, "0")}`;
		const short = /^#([0-9a-f]{3})$/.exec(folded);
		if (short) return `#${[...short[1]].map((c) => c + c).join("")}`;
		return /^#[0-9a-f]{6}$/.test(folded) ? folded : null;
	};

	for (const file of files) {
		const data = JSON.parse(fs.readFileSync(path.join(casesDir, file), "utf8"));
		for (let i = 0; i < data.length; i += 2) {
			const source = data[i];
			const serialized = data[i + 1];
			if (typeof source !== "string" || serialized === null) continue;
			const want = canonical(fold(serialized));
			if (want === null) continue;
			const got = canonical(fold(source));
			if (got === null) continue;

			it(`${file} reads ${JSON.stringify(source)} as ${want}`, () => {
				expect(got).toBe(want);
			});
		}
	}
});

// The corpus states a parse as a tree, and webpack's parser entry points are
// the spec's own algorithms, so the two compare directly once the nodes are
// written in upstream's JSON form. What is not compared says why below.
describe("css-parsing-tests trees", () => {
	// What an entry point returning one value says instead of a tree when the
	// spec says "syntax error": no serialization could stand for it.
	const SYNTAX_ERROR = "<syntax error>";

	/**
	 * Read a one-value entry point the way the comparison needs it.
	 * @template V, R
	 * @param {(source: string) => V | undefined} parse the entry point
	 * @param {(value: V, source: string) => R} serialize how to write what it returned
	 * @returns {(source: string) => R | string} its reading, or `SYNTAX_ERROR`
	 */
	const one = (parse, serialize) => (source) => {
		const value = parse(source);
		return value === undefined ? SYNTAX_ERROR : serialize(value, source);
	};

	/** @type {[file: string, parse: (source: string) => CorpusValue, single?: boolean][]} */
	const ENTRY_POINTS = [
		[
			"component_value_list",
			(source) => serializeComponentValues(parseAListOfComponentValues(source))
		],
		[
			"one_component_value",
			one(parseAComponentValue, serializeComponentValue),
			true
		],
		["one_declaration", one(parseADeclaration, serializeDeclaration), true],
		[
			"one_rule",
			one(parseARule, (rule, source) => serializeRules([rule], source)[0]),
			true
		],
		// `rule_list` is the spec's "parse a list of rules" with the top-level flag
		// unset, which is what a block's contents are read as — a stylesheet's are
		// the flag set, and the two differ over whether CDO/CDC are discarded.
		[
			"rule_list",
			(source) => serializeRules(parseABlocksContents(source).rules, source)
		],
		[
			"stylesheet",
			(source) => serializeStylesheet(parseAStylesheet(source), source)
		]
	];

	// WHY: every entry is the same thing — upstream's README pins the 2021
	// candidate recommendation and webpack implements the editor's draft, which
	// changed each of these. None is webpack reading the spec it targets
	// differently, which would be a defect rather than a line here. A listed
	// case is asserted to *still* diverge, so fixing one fails this suite.
	const KNOWN_DIVERGENCES = new Map([
		// The editor's draft dropped `<unicode-range-token>` and the `~=`-style
		// match tokens; both are delims it reassembles at the grammar level.
		["component_value_list #38", "unicode-range token"],
		["component_value_list #39", "unicode-range token"],
		["component_value_list #40", "unicode-range token"],
		["component_value_list #41", "unicode-range token"],
		["component_value_list #42", "unicode-range token"],
		["component_value_list #43", "unicode-range token"],
		["component_value_list #44", "unicode-range token"],
		["component_value_list #45", "unicode-range token"],
		["component_value_list #46", "unicode-range token"],
		["component_value_list #47", "match token"],
		["component_value_list #48", "match token"],
		// §5.4.6 steps 2 and 4 now discard the whitespace around a value and step
		// 5 stops it at a `;`; the 2021 draft kept all three as component values.
		["one_declaration #11", "whitespace around a value"],
		["one_declaration #15", "whitespace around a value"],
		["one_declaration #16", "whitespace around a value"],
		["one_declaration #17", "whitespace around a value"],
		["one_declaration #18", "whitespace around a value"],
		["one_declaration #19", "whitespace around a value"],
		["one_declaration #12", "a `;` stopping a value"],
		["one_declaration #14", "a `;` stopping a value"]
	]);

	// The two unrelated things upstream writes as `["error", …]`: these, an entry
	// point's failure return, and a token the tokenizer produced — a stray closer,
	// a bad string, a bad url — which the serializer states like any other.
	const PARSE_FAILURES = new Set([
		"empty",
		"eof-in-string",
		"eof-in-url",
		"extra-input",
		"invalid"
	]);

	/**
	 * Whether upstream states a failure return for a case, at any depth — a rule
	 * list holds its invalid rule inside the list.
	 * @param {CorpusValue} value an expected value
	 * @returns {boolean} true when the case states a failure
	 */
	const statesAFailure = (value) =>
		Array.isArray(value) &&
		(value[0] === "error"
			? PARSE_FAILURES.has(/** @type {string} */ (value[1]))
			: value.some(statesAFailure));

	/**
	 * The same expectation with the failures taken out, at any depth: what a list
	 * entry point still holds once it has discarded what it could not read.
	 * @param {CorpusValue} value an expected value
	 * @returns {CorpusValue} the items that survive
	 */
	const withoutFailures = (value) =>
		Array.isArray(value)
			? value
					.filter(
						(item) =>
							!Array.isArray(item) ||
							item[0] !== "error" ||
							!PARSE_FAILURES.has(/** @type {string} */ (item[1]))
					)
					.map(withoutFailures)
			: value;

	for (const [file, parse, single] of ENTRY_POINTS) {
		const path_ = path.join(casesDir, `${file}.json`);
		if (!fs.existsSync(path_)) {
			it(`submodule not initialized (${file})`, () => {
				// No-op: the conformance data is an optional git submodule.
			});

			continue;
		}
		const data = JSON.parse(fs.readFileSync(path_, "utf8"));
		for (let i = 0; i < data.length; i += 2) {
			const source = data[i];
			const expected = data[i + 1];
			if (typeof source !== "string") continue;
			// A stated failure is compared too: a one-value entry point owes the
			// syntax error, and a list owes what it holds once the failure is
			// discarded — which is the only part of it webpack ever materializes.
			const failed = statesAFailure(expected);
			const want = failed
				? single === true
					? SYNTAX_ERROR
					: withoutFailures(expected)
				: expected;
			const name = `${file} #${i / 2}`;
			const divergence = KNOWN_DIVERGENCES.get(name);
			const label = divergence
				? `${name} still diverges: ${divergence}`
				: `${name} reads ${JSON.stringify(source).slice(0, 60)}`;

			it(label, () => {
				let actual;
				try {
					actual = parse(source);
				} catch (err) {
					actual = `threw: ${/** @type {Error} */ (err).message}`;
				}
				if (divergence) {
					expect(actual).not.toEqual(want);
				} else {
					expect(actual).toEqual(want);
				}
			});
		}
	}
});
