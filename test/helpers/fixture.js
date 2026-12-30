"use strict";

const { createHash } = require("crypto");
const fs = require("fs");
const path = require("path");
const { diff } = require("jest-diff");
const { SourceMapSource } = require("webpack-sources");
const { namedRenderer } = require("./embeddedRenderers");

/** @import { MapAnchor } from "./syntaxInvariants/sourceMaps.js" */
/** @typedef {Parameters<typeof namedRenderer>[0]} RendererName */

const ROOT = path.join(__dirname, "..", "..");
const FIXTURES = path.join(ROOT, "test", "fixtures");

/** @typedef {"css" | "html" | "javascript" | "json" | "markdown" | "typescript" | "xml"} FixtureLanguage */

/** @type {Map<string, string>} */
const cache = new Map();

/**
 * The inputs a `fixture.js` `source()` made, whose snapshot entries
 * `snapshotOf` cuts to an excerpt.
 * @type {Set<string>}
 */
const generated = new Set();

/**
 * @param {FixtureLanguage} lang a fixture language
 * @returns {string} the file name its inputs are kept under
 */
const indexFile = (lang) =>
	lang === "javascript"
		? "index.js"
		: lang === "typescript"
			? "index.ts"
			: lang === "markdown"
				? "index.md"
				: `index.${lang}`;

/**
 * What a fixture directory's `fixture.js` exports, for what JSON cannot hold:
 * `source()` makes the input, `source(n)` where it declares the parameter the
 * input at size `n`, and any other export is a value the fixture's JSON names
 * as `{ "fixture": "<export>" }`.
 * @typedef {{ source?: (n?: number) => string, [name: string]: FixtureExport | undefined }} FixtureCode
 */

/**
 * A function a `fixture.js` exports, which the runner calls with what its
 * role hands it (see `fixtures`); each call site casts it to that role.
 * @typedef {(...args: never[]) => void} FixtureFunction
 */

/**
 * What a `fixture.js` export, or a print set once its JSON is revived, holds.
 * @typedef {FixtureFunction | RegExp | Buffer | string | number | bigint | boolean | null | undefined | FixtureArray | { [key: string]: FixtureExport }} FixtureExport
 */

/** @typedef {FixtureExport[]} FixtureArray */

/**
 * A value of a fixture's JSON.
 * @typedef {string | number | boolean | null | JsonArray | { [key: string]: JsonValue }} JsonValue
 */

/** @typedef {JsonValue[]} JsonArray */

/**
 * A value of a fixture's JSON, each `{ "fixture" }` in it a `FixtureRef`.
 * @typedef {string | number | boolean | null | undefined | FixtureRef | SpecArray | { [key: string]: SpecValue }} SpecValue
 */

/** @typedef {SpecValue[]} SpecArray */

/**
 * @param {string} dir a fixture directory
 * @returns {FixtureCode} what its `fixture.js` exports, nothing where it has none
 */
const codeOf = (dir) => {
	const file = path.join(dir, "fixture.js");
	return fs.existsSync(file) ? require(file) : {};
};

/**
 * One unit-test input, kept once under `test/fixtures/<lang>/<name>/`: its
 * `index.<ext>`, or what its `fixture.js` `source()` returns where it has
 * none. A fixture with both throws, as it has two inputs.
 * @param {FixtureLanguage} lang the language the input is written in
 * @param {string} name the fixture directory
 * @returns {string} the input
 */
const fixture = (lang, name) => {
	const dir = path.join(FIXTURES, lang, name);
	const file = path.join(dir, indexFile(lang));
	let source = cache.get(file);
	if (source === undefined) {
		const { source: make } = codeOf(dir);
		if (make === undefined) {
			source = fs.readFileSync(file, "utf8");
		} else {
			if (fs.existsSync(file)) {
				throw new Error(`${name} has both ${indexFile(lang)} and source()`);
			}
			source = make();
			generated.add(source);
		}
		cache.set(file, source);
	}
	return source;
};

/**
 * A `{ "fixture": "<export>" }` value of a fixture's JSON, holding that export
 * of its `fixture.js`; it writes itself back as that JSON, so titles keep it.
 */
class FixtureRef {
	/**
	 * @param {string} name the export's name
	 * @param {FixtureExport} value the export
	 */
	constructor(name, value) {
		this.name = name;
		this.value = value;
	}

	/**
	 * @returns {{ fixture: string }} the JSON it was read from
	 */
	toJSON() {
		return { fixture: this.name };
	}
}

/**
 * @param {JsonValue} value a JSON value of a fixture's
 * @param {FixtureCode} code what its `fixture.js` exports
 * @param {string} what the fixture, for the error
 * @returns {SpecValue} it with each `{ "fixture" }` a `FixtureRef`; an unknown name throws
 */
const withRefs = (value, code, what) => {
	if (Array.isArray(value)) {
		return value.map((one) => withRefs(one, code, what));
	}
	if (value === null || typeof value !== "object") return value;
	const object = value;
	const keys = Object.keys(object);
	if (keys.length === 1 && typeof object.fixture === "string") {
		const name = object.fixture;
		if (
			name === "source" ||
			!Object.prototype.hasOwnProperty.call(code, name)
		) {
			throw new Error(`${what}: fixture.js exports no "${name}"`);
		}
		return new FixtureRef(name, code[name]);
	}
	/** @type {Record<string, SpecValue>} */
	const out = {};
	for (const key of keys) out[key] = withRefs(object[key], code, what);
	return out;
};

/**
 * @param {SpecValue} value a fixture's JSON value, `FixtureRef`s in it
 * @returns {FixtureExport} it with each `FixtureRef` the export it holds
 */
const resolveRefs = (value) => {
	if (value instanceof FixtureRef) return value.value;
	if (Array.isArray(value)) return value.map(resolveRefs);
	if (value === null || typeof value !== "object") return value;
	/** @type {Record<string, FixtureExport>} */
	const out = {};
	for (const [key, one] of Object.entries(value)) out[key] = resolveRefs(one);
	return out;
};

/**
 * @param {SpecValue} ref what a `check` key holds
 * @returns {Check} the function it names
 */
const checkOf = (ref) => {
	if (!(ref instanceof FixtureRef) || typeof ref.value !== "function") {
		throw new Error('"check" names a function of fixture.js');
	}
	return /** @type {Check} */ (ref.value);
};

/**
 * @typedef {object} CheckContext
 * @property {string} source the fixture's input
 * @property {ParseRun | PrintSet} spec the print set or `parse.json` run it checks
 * @property {string=} visits a print's visit log, where its set has `visit`
 */

/**
 * What a `check` returns, snapshotted as JSON with each Error as its text.
 * @typedef {string | number | boolean | null | undefined | Error | SummaryArray | { [key: string]: Summary }} Summary
 */

/** @typedef {Summary[]} SummaryArray */

/**
 * A `fixture.js` `check`: given the printer's result (none for a set that
 * only walks), or a run's values.
 * @typedef {(result: MinimizerResult | string[] | undefined, context: CheckContext) => Summary} Check
 */

/**
 * @param {Summary} summary what a `check` returned
 * @returns {string} it as JSON, an Error as its text
 */
const summaryText = (summary) => {
	const text = JSON.stringify(summary, errorText);
	return text === undefined ? "undefined" : text;
};

/** How many characters of each end an excerpt keeps. */
const EXCERPT = 200;

/**
 * A snapshot entry of a fixture's: as it is, but from a `source()` input
 * longer than an excerpt, its length, a digest and both ends.
 * @param {string} source the fixture's input
 * @param {string} text what it would snapshot
 * @returns {string} the entry
 */
const snapshotOf = (source, text) => {
	if (!generated.has(source)) return text;
	if (text.length <= EXCERPT * 2) return snapshotText(text);
	const digest = createHash("sha256").update(text).digest("hex").slice(0, 16);
	return snapshotText(
		`length ${text.length}, sha256 ${digest}\n${text.slice(
			0,
			EXCERPT
		)}\n…\n${text.slice(-EXCERPT)}`
	);
};

/**
 * What `snapshotOf` makes of the text a writer writes in pieces, without
 * joining them where it would only digest them: a tree whose text outgrows
 * the longest string an engine holds still snapshots.
 * @param {string} source the fixture's input
 * @param {(write: (piece: string) => void) => void} writeAll writes the text, piece by piece
 * @returns {string} the entry
 */
const snapshotOfPieces = (source, writeAll) => {
	/**
	 * @returns {string} the text, joined
	 */
	const joined = () => {
		/** @type {string[]} */
		const pieces = [];
		writeAll((piece) => {
			pieces.push(piece);
		});
		return pieces.join("");
	};
	if (!generated.has(source)) return snapshotText(joined());
	const hash = createHash("sha256");
	let length = 0;
	let head = "";
	let tail = "";
	let plain = true;
	writeAll((piece) => {
		if (!plain) return;
		if (snapshotText(piece) !== piece) {
			plain = false;
			return;
		}
		hash.update(piece);
		length += piece.length;
		if (head.length < EXCERPT) head += piece.slice(0, EXCERPT - head.length);
		tail =
			piece.length >= EXCERPT
				? piece.slice(-EXCERPT)
				: (tail + piece).slice(-EXCERPT);
	});
	// Escaping moves the digest's bytes, so such a text is joined after all.
	if (!plain || length <= EXCERPT * 2) {
		return snapshotOf(source, snapshotText(joined()));
	}
	const digest = hash.digest("hex").slice(0, 16);
	return snapshotText(
		`length ${length}, sha256 ${digest}\n${head}\n…\n${tail}`
	);
};

/**
 * A relation a fixture is allowed to break, with why it is owed nothing.
 * @typedef {object} KnownDifference
 * @property {string} relation the relation, as a finding names it
 * @property {string} contains text the finding's repro holds
 * @property {string[]=} presets the option sets it shows under, every one where absent, as the comparison scripts' `Expected` narrows one
 * @property {("node" | "bun" | "deno")[]=} runtimes the JavaScript engines it applies to, every one where absent
 * @property {number=} nodeBefore for TypeScript's `node` relation, the major version of Node.js that no longer shows it
 * @property {string} why the reason, read by whoever meets the entry later
 */

/** @typedef {{ mode: "minify" | "beautify", xml?: boolean, sourceType?: import("../../lib/javascript/syntax-parser").JavascriptSourceType }} PrintOptionSet */

/**
 * A print set with what `readPrint` reads off it.
 * @typedef {PrintOptionSet & { print?: string, map?: true, visit?: true | VisitSpec | FixtureRef, minimizer?: MinimizerCall, check?: FixtureRef }} PrintSet
 */

/**
 * One call a fixture's `parse.json` asks the runner to make and snapshot, on
 * top of the tokens and parse every fixture gets.
 * @typedef {object} ParseRun
 * @property {string=} entry the public entry point, by the name the language's runner lists it under; its document parse where absent
 * @property {Record<string, SpecValue>=} options the JSON options the entry is called with
 * @property {boolean=} visit whether the callbacks the entry makes are logged as one more entry of one line
 * @property {number=} pos the offset the entry starts reading at, where it takes one
 * @property {FixtureRef=} check a `fixture.js` function given the values and a `CheckContext`, whose answer is logged as one more entry
 */

/**
 * What a fixture's `calls.json` asks of a language's helpers: by helper name,
 * each call's arguments and what it answers, left out where that is undefined.
 * @typedef {Record<string, [JsonValue[], JsonValue?][]>} HelperCalls
 */

/**
 * What a walk visits, logs and does, for a print set's `visit`.
 * @typedef {object} VisitSpec
 * @property {string[]=} types the `NodeType` names visited, every one where absent
 * @property {string[]=} fields the reads (see `fieldRead`) each enter logs
 * @property {boolean=} exit whether exits are logged too, as they are by default
 * @property {VisitAction[]=} at what a visitor does at a node
 */

/**
 * @typedef {object} VisitAction
 * @property {string} type the `NodeType` name it acts at
 * @property {("enter" | "exit")=} on the call it acts in, enter where absent
 * @property {string=} name only at a node of this name
 * @property {string=} source only at a node whose source starts with this
 * @property {number=} index only at a node at this index among its siblings
 * @property {number=} nth only at this one of the calls the rest matches, from 0
 * @property {"skipChildren" | "stop" | "remove" | "replace" | "replaceWith" | "insert" | "setName" | "setValue" | "setFlag" | "setText" | "replaceText"} do the path method it calls
 * @property {string=} with the text `replace` writes in the node's place
 * @property {ActionArgument[]=} args what the method is called with
 */

/**
 * An argument of a path method: a JSON value, `{ "Field" }`, `{ "Flag" }` or
 * `{ "Part" }` naming an enum's member, `{ "node" }` naming a node (see
 * `nodeOf`), `{ "bigint" }` or `{ "regexp", "flags"? }`.
 * @typedef {JsonValue} ActionArgument
 */

/**
 * @typedef {object} ParseContext
 * @property {number} pos the run's `pos`
 */

/**
 * A labeled snapshot value: `snapshotEntries` writes it under its label.
 * @typedef {[string, string]} SnapshotEntry
 */

/**
 * @typedef {object} ParseEntry
 * @property {(source: string, options: FixtureOptions, log: string[] | undefined, context: ParseContext) => SnapshotEntry[]} read what to snapshot, in order, writing each callback it makes to `log` where it is given one
 * @property {boolean=} records whether it takes callbacks `visit: true` records
 * @property {boolean=} positions whether it takes `pos`
 */

/**
 * The enums and accessors a language's parser exports, which `visit` and
 * `fields` name members of.
 * @typedef {object} SyntaxEnums
 * @property {Record<string, number>} NodeType node types
 * @property {Record<string, number>} Flag node flags
 * @property {Record<string, number>} Field node fields
 * @property {Record<string, number>} Part node parts
 * @property {NodeReader} A the accessors, each taking the node last
 */

/**
 * Options a fixture's JSON wrote, each `{ "fixture" }` the export it names.
 * @typedef {{ [key: string]: FixtureExport }} FixtureOptions
 */

/**
 * A value a `fields` read answers.
 * @typedef {TreeValue | number[] | undefined} ReadValue
 */

/**
 * The reads every language's `A` and visitor path share, each taking the node
 * last; on a path, a node left out is the one visited.
 * @typedef {{
 *   readonly node: number,
 *   readonly parent: number | null,
 *   readonly index: number,
 *   skipChildren(): void,
 *   stop(): void,
 *   insert(where: "before" | "after" | number, nodes: string, n?: number): number[],
 *   setName(name: string, n?: number): void,
 *   setValue(value: string, n?: number): void,
 *   setFlag(flag: number, on: boolean, n?: number): void,
 *   setText(part: number, text: string, n?: number): void,
 *   remove(n?: number): void,
 *   replaceText?(text: string, n?: number): void,
 *   replaceWith(replacement: string, n?: number): number[],
 *   type(n?: number): number,
 *   range(n?: number): [number, number],
 *   start(n?: number): number,
 *   end(n?: number): number,
 *   loc(n?: number): [number, number, number, number],
 *   source(n?: number, end?: number): string,
 *   name(n?: number): string,
 *   value(n?: number): TreeValue | undefined,
 *   childCount(n?: number): number,
 *   children(n?: number): number[],
 *   fieldCount(field: number, n?: number): number,
 *   field(i: number, field: number, n?: number): number,
 *   flag(flag: number, n?: number): boolean,
 *   rangeOf(part: number, n?: number): [number, number] | null,
 *   startOf(part: number, n?: number): number,
 *   endOf(part: number, n?: number): number,
 *   textOf(part: number, n?: number): string | null
 * }} NodeReader
 */

/** @typedef {(reader: NodeReader, node: number | undefined) => ReadValue} FieldRead */

/** @typedef {NodeReader & { ancestor(depth: number): number }} WalkPath a visitor's path, which knows what it is inside */

/**
 * A visitor map `visitorsOf` builds, each language's path a `WalkPath`.
 * @typedef {Record<number, { enter: (path: WalkPath) => void, exit?: (path: WalkPath) => void }>} Visitors
 */

/**
 * A `fixture.js` `visit`, which builds the visitor map itself.
 * @typedef {(log: string[], enums: SyntaxEnums) => Visitors} VisitorsExport
 */

/**
 * What a print returns.
 * @typedef {{ code: string, map?: SourceMap, warnings?: (Error | string)[], errors?: (Error | string)[], extractedComments?: string[] }} ProcessResult
 */

/**
 * What a minimizer returns: XML's hands back a Buffer input it cannot read.
 * @typedef {Omit<ProcessResult, "code"> & { code: string | Buffer }} MinimizerResult
 */

/**
 * What `readPrint` asks of a language's `SourceProcessor`; its
 * options are the fixture's, which the language reads.
 * @template [O=FixtureOptions]
 * @typedef {{
 * use(visitors: Visitors): Processing<O>,
 * process(source: string, options: O): ProcessResult | undefined,
 * processAsync(source: string, options: O & PrintOptionSet): Promise<ProcessResult>,
 * }} Processing
 */

/**
 * A print set as the printer takes it, its JSON revived.
 * @typedef {PrintOptionSet & FixtureOptions} PrintOptions
 */

/**
 * A language's minimizer, given the asset, its input map, the print set's
 * options and the `extractComments` argument.
 * @typedef {(input: Record<string, string | Buffer>, sourceMap: RawSourceMap | undefined, options: FixtureOptions, extractComments: ExtractComments | undefined) => Promise<MinimizerResult>} Minimizer
 */

/** @import { RawSourceMap } from "webpack-sources" */
/** @import { TreeValue } from "../../lib/javascript/syntax-parser.js" */
/** @import { ExtractCommentsOption as ExtractComments } from "../../lib/javascript/js-minify.js" */
/** @import { KeptTree, SourceMap } from "../../lib/util/SourceProcessor.js" */

/**
 * What a print set's `minimizer` hands the minimizer beside the source.
 * @typedef {object} MinimizerCall
 * @property {SpecValue=} extractComments its `extractComments` argument, a RegExp written as `{ "regexp" }`
 * @property {string=} sourceMap a file in the fixture's directory holding the input source map
 * @property {boolean=} buffer whether the asset is a Buffer rather than a string
 * @property {string=} asset the asset's name, `index.<ext>` where absent
 */

/**
 * The printers a print set's `print` names: `process` (the default),
 * `processAsync` and the language's minimizer.
 * @typedef {object} Printers
 * @property {new () => Processing} Processor the language's `SourceProcessor`
 * @property {SyntaxEnums} enums its parser's enums
 * @property {string} minimizer the minimizer's name
 * @property {() => Minimizer} load loads the minimizer, whose arguments and result differ by language
 * @property {string} asset the asset name it is given the source under
 * @property {((options: FixtureOptions) => FixtureOptions)=} prepare what the language makes of a set's options before printing, such as `NodeType` names read
 */

/**
 * @typedef {object} FixtureEntry
 * @property {string} name the fixture directory
 * @property {string} dir its path
 * @property {string} source its input
 * @property {PrintOptionSet[]} options the option sets it is printed under, beautifying and minifying with the defaults first
 * @property {PrintOptionSet[]} behavior those of them whose print runs against the source and must do what it does
 * @property {Map<PrintOptionSet, number>} gzipLimits the most gzip bytes the prints of those naming `maxGzip` may take
 * @property {Map<PrintOptionSet, MapAnchor[]>} mapAnchors what the source maps of those naming `maps` hold
 * @property {{ given: string, before: string, after: string }[]} runs one per entry of its `cases.json`, or a single one without: the entry as JSON, and what runs before and after either program, its globals and `setup.js`, then `invoke.js`
 * @property {ParseRun[]} parses the calls its `parse.json` asks for
 * @property {HelperCalls} calls the calls its `calls.json` makes of the parser's helpers
 * @property {KnownDifference[]} expected what its `expected.json` lets it break, but for `scaling` and `BROWSER_RELATIONS`
 * @property {((n?: number) => string) | undefined} sized its `fixture.js` `source(n)`, where that declares the size it builds the input at
 * @property {KnownDifference[]} expectedScaling what its `expected.json` lets the `scaling` relation report
 * @property {KnownDifference[]} expectedBrowser what its `expected.json` lets `syntax-fuzz.spectest.js` find in a browser
 */

// The relations only a browser can break, held by `syntax-fuzz.spectest.js`:
// a print's computed styles, render and DOM facets, a beautified sheet's
// CSSOM, and the parser's tree against the browser's.
const BROWSER_RELATIONS = new Set([
	"styles",
	"renders",
	"facets",
	"cssom",
	"dom"
]);

/**
 * @param {string} file a JSON file
 * @returns {JsonValue[]} its array, or none where the file is absent
 */
const readList = (file) =>
	fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : [];

/**
 * @param {string} file a fixture's `calls.json`
 * @returns {HelperCalls} what it holds, or no call where the file is absent
 */
const readCalls = (file) =>
	fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};

/**
 * @param {string} file a file
 * @returns {string} its text, or none where the file is absent
 */
const readText = (file) =>
	fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";

/**
 * @param {string} dir the fixture's directory
 * @returns {FixtureEntry["runs"]} what runs around its programs, once per case
 */
const readRuns = (dir) => {
	const before = readText(path.join(dir, "setup.js"));
	const after = readText(path.join(dir, "invoke.js"));
	const cases = /** @type {Record<string, JsonValue>[]} */ (
		readList(path.join(dir, "cases.json"))
	);
	if (cases.length === 0) return [{ given: "", before, after }];
	return cases.map((globals) => ({
		given: JSON.stringify(globals),
		before:
			Object.keys(globals)
				.map((name) => `var ${name} = ${JSON.stringify(globals[name])};\n`)
				.join("") + before,
		after
	}));
};

// A `configCases/` path a README names in backticks, up to the closing one.
const CONFIG_CASE_RE = /`(test\/configCases\/[^`]+)`/g;

/**
 * Throws when a fixture's `README.md` names a `test/configCases/` path that
 * does not exist, so a renamed or removed build case cannot leave it stale.
 * @param {string} dir the fixture's directory
 * @returns {void}
 */
const checkReadme = (dir) => {
	const file = path.join(dir, "README.md");
	if (!fs.existsSync(file)) return;
	const text = fs.readFileSync(file, "utf8");
	CONFIG_CASE_RE.lastIndex = 0;
	let match;
	while ((match = CONFIG_CASE_RE.exec(text)) !== null) {
		if (!fs.existsSync(path.join(ROOT, match[1]))) {
			throw new Error(`${file} names \`${match[1]}\`, which does not exist`);
		}
	}
};

/**
 * Every fixture of a language with what the runner asks of it, beautified and
 * minified by default. Its `options.json` lists more print sets; a JavaScript one
 * marked `"behavior": true` (marker left out of what the printer gets) also
 * runs, a CSS, HTML or SVG one also renders, and a mark in another language
 * throws, as does a `README.md` naming a missing `test/configCases/` path. A
 * JavaScript set's `"maxGzip"` limits its print's size, and its `"maps"` lists
 * the `MapAnchor`s its source map holds (both left out as well). Its
 * `setup.js` runs before, and its `invoke.js` after, the source and its print,
 * once per entry of its `cases.json`, whose keys are globals of that run.
 * A print set names a renderer and a RegExp in JSON (see `printOptions`), and
 * `print`, `visit`, `minimizer` and `check` in one are read by `readPrint`;
 * `parse.json` lists `ParseRun`s, each read by `readRun`; `calls.json` holds
 * `HelperCalls`, answered by `answerCalls`. A `fixture.js`
 * beside them (CommonJS, Node 10 syntax) holds what JSON cannot:
 * - `source()` returns the input, in place of `index.<ext>`; each snapshot
 *   entry longer than two excerpts becomes its length, a digest and both ends.
 *   One declaring a parameter, `source(n)`, builds it at size `n` too, which
 *   `scalingFindings` (`syntaxInvariants/index.js`) holds to the `scaling` relation.
 *   An input past `INVARIANT_BUDGET` (`syntaxInvariants/index.js`) skips the
 *   cuts, respellings and extra minify presets; one deeper than the
 *   stack snapshots `OVERFLOW` where a stage runs out and holds no relation.
 * - Any other export is what `{ "fixture": "<export>" }` stands for anywhere
 *   in either file; an unknown name throws. A `visit` export is called with
 *   the log and the enums and returns the visitor map; a `check` export is
 *   called with the printer's result, or a run's values, and `{ source, spec }`,
 *   and what it returns is snapshotted as JSON.
 * @param {FixtureLanguage} lang the language
 * @returns {FixtureEntry[]} one entry per fixture, by name
 */
const fixtures = (lang) => {
	/** @type {FixtureEntry[]} */
	const entries = [];
	const dir = path.join(FIXTURES, lang);
	/** @type {PrintOptionSet[]} */
	const defaults = [{ mode: "beautify" }, { mode: "minify" }];
	for (const name of fs.readdirSync(dir).sort()) {
		const code = codeOf(path.join(dir, name));
		if (
			code.source === undefined &&
			!fs.existsSync(path.join(dir, name, indexFile(lang)))
		) {
			continue;
		}
		checkReadme(path.join(dir, name));
		/** @type {Map<string, PrintOptionSet>} */
		const options = new Map(defaults.map((one) => [JSON.stringify(one), one]));
		/** @type {Set<PrintOptionSet>} */
		const behavior = new Set();
		/** @type {Map<PrintOptionSet, number>} */
		const gzipLimits = new Map();
		/** @type {Map<PrintOptionSet, MapAnchor[]>} */
		const mapAnchors = new Map();
		for (const {
			behavior: runs,
			maxGzip,
			maps,
			...one
		} of /** @type {(PrintOptionSet & { behavior?: boolean, maxGzip?: number, maps?: MapAnchor[] })[]} */ (
			withRefs(readList(path.join(dir, name, "options.json")), code, name)
		)) {
			const key = JSON.stringify(one);
			// JavaScript runs in Node.js, CSS, HTML and SVG render in a browser and
			// Markdown renders to HTML: a mark elsewhere would hold nothing.
			if (
				runs !== undefined &&
				lang !== "javascript" &&
				lang !== "css" &&
				lang !== "html" &&
				lang !== "xml" &&
				lang !== "markdown"
			) {
				throw new Error(
					`${name}: "behavior" runs a print, and ${lang} has no runtime`
				);
			}
			// Only the JavaScript runner weighs or maps a print, and `readPrint` neither.
			if (
				(maxGzip !== undefined || maps !== undefined) &&
				(lang !== "javascript" || declaresPrint(one))
			) {
				throw new Error(`${name}: "maxGzip" or "maps" would hold nothing`);
			}
			if (!options.has(key)) options.set(key, one);
			const set = /** @type {PrintOptionSet} */ (options.get(key));
			if (runs === true) behavior.add(set);
			if (maxGzip !== undefined) gzipLimits.set(set, maxGzip);
			if (maps !== undefined) mapAnchors.set(set, maps);
		}
		const known = /** @type {KnownDifference[]} */ (
			readList(path.join(dir, name, "expected.json"))
		);
		entries.push({
			name,
			dir: path.join(dir, name),
			source: fixture(lang, name),
			options: [...options.values()],
			behavior: [...behavior],
			gzipLimits,
			mapAnchors,
			runs: readRuns(path.join(dir, name)),
			parses: /** @type {ParseRun[]} */ (
				withRefs(readList(path.join(dir, name, "parse.json")), code, name)
			),
			calls: readCalls(path.join(dir, name, "calls.json")),
			expected: known.filter(
				({ relation }) =>
					relation !== "scaling" && !BROWSER_RELATIONS.has(relation)
			),
			sized:
				code.source !== undefined && code.source.length > 0
					? code.source
					: undefined,
			expectedScaling: known.filter(({ relation }) => relation === "scaling"),
			expectedBrowser: known.filter(({ relation }) =>
				BROWSER_RELATIONS.has(relation)
			)
		});
	}
	return entries;
};

/**
 * What a fixture's findings leave unexplained: each finding no entry names,
 * and each entry no finding needs any more, which has to go. A source past
 * `INVARIANT_BUDGET` skips relations an entry may answer for, so none is stale.
 * @param {{ preset: string, report: { relation: string, what: string, repro: string } }[]} findings what the relations reported
 * @param {KnownDifference[]} expected the fixture's known differences
 * @param {string} source the fixture's input
 * @returns {string[]} one line per finding left over or entry gone stale
 */
const unexplained = (findings, expected, source) => {
	const runtime =
		process.versions.bun !== undefined
			? "bun"
			: process.versions.deno !== undefined
				? "deno"
				: "node";
	const active = expected.filter(
		(entry) => entry.runtimes === undefined || entry.runtimes.includes(runtime)
	);
	/** @type {Set<KnownDifference>} */
	const used = new Set();
	/** @type {string[]} */
	const left = [];
	for (const { preset, report } of findings) {
		const entry = active.find(
			(one) =>
				one.relation === report.relation &&
				report.repro.includes(one.contains) &&
				(one.presets === undefined || one.presets.includes(preset))
		);
		if (entry === undefined) {
			left.push(
				`${report.relation} [${preset}] ${report.what}\n${report.repro}`
			);
		} else {
			used.add(entry);
		}
	}
	for (const entry of active) {
		if (!used.has(entry) && source.length <= INVARIANT_BUDGET) {
			left.push(`stale: ${entry.relation} ${entry.contains}`);
		}
	}
	return left;
};

/** A lone surrogate, which a snapshot file, being UTF-8, cannot hold. */
const LONE_SURROGATE =
	/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g;

/**
 * A printed text as a snapshot holds it: raw where it reads as text, escaped
 * where a control character or lone surrogate would otherwise land in
 * the snapshot file, keeping quotes, tabs and line feeds as written.
 * @param {string} text what was printed
 * @returns {string} the snapshot's value
 */
const snapshotText = (text) => {
	LONE_SURROGATE.lastIndex = 0;
	if (
		// eslint-disable-next-line no-control-regex
		!/[\u0000-\u0008\u000B-\u001F\u007F]/.test(text) &&
		!LONE_SURROGATE.test(text)
	) {
		return text;
	}
	return (
		text
			// eslint-disable-next-line no-control-regex
			.replace(/\\|[\u0000-\u0008\u000B-\u001F\u007F]/g, (unit) =>
				unit === "\u007F" ? "\\u007f" : JSON.stringify(unit).slice(1, -1)
			)
			.replace(
				LONE_SURROGATE,
				(unit) => `\\u${unit.charCodeAt(0).toString(16)}`
			)
	);
};

/**
 * The size past which a source is held only to the relations that cost about
 * its length: spans, idempotence under the first preset, beautify and copy,
 * what the first preset keeps, and purity among all the others. The cuts,
 * slices, respellings and extra minify presets read it again per site, which a
 * filler of hundreds of kilobytes turns into minutes. 20000 characters, the
 * cap on running a script, spares every file fixture but three 40 KB HTML
 * pages; the generated ones past it are fillers whose point is their size.
 */
const INVARIANT_BUDGET = 20000;

/** What a read deeper than the stack answers. */
const OVERFLOW = "overflows the stack";

/**
 * One entry of a token line, the format every language's runner shares:
 * `kind[start,end|start,end…]flag`, a parse error as `severity[start,end]:code`
 * and, ending the line, `end=<offset>` where reading stopped.
 * @see TESTING_DOCS.md#token-lines for what each pair and flag of a token line means
 * @param {string} kind the token kind, or the severity of a parse error
 * @param {number[]} ranges offset pairs, `-1` where a part is absent
 * @param {string=} suffix what follows the ranges
 * @returns {string} the token as the token line holds it
 */
const tokenText = (kind, ranges, suffix = "") => {
	/** @type {string[]} */
	const pairs = [];
	for (let i = 0; i < ranges.length; i += 2) {
		pairs.push(`${ranges[i]},${ranges[i + 1]}`);
	}
	return `${kind}[${pairs.join("|")}]${suffix}`;
};

/**
 * A comment as every language's token line holds it: its range, its text's
 * and its opener's, then the opener (`/*`, `//`, `<!--`, `<![CDATA[`, …) as
 * its flag.
 * @param {string} source what it was read from
 * @param {number} start where it starts
 * @param {number} end where it ends
 * @param {number} dataStart where its text starts
 * @param {number} dataEnd where its text ends
 * @returns {string} the entry
 */
const commentText = (source, start, end, dataStart, dataEnd) =>
	dataStart > start
		? tokenText(
				"comment",
				[start, end, dataStart, dataEnd, start, dataStart],
				source.slice(start, dataStart)
			)
		: tokenText("comment", [start, end, dataStart, dataEnd]);

/**
 * An open tag as the HTML and XML token lines hold it: its range and its
 * name's, then a self-closing `/`'s range and the flag.
 * @param {string} source what it was read from
 * @param {number} start where it starts
 * @param {number} end where it ends, past its `>`
 * @param {number} nameStart where its name starts
 * @param {number} nameEnd where its name ends
 * @param {boolean} selfClosing whether it ends `/>`
 * @returns {string} the entry
 */
const openTagText = (source, start, end, nameStart, nameEnd, selfClosing) => {
	if (!selfClosing) return tokenText("open", [start, end, nameStart, nameEnd]);
	// Both grammars read a tag as self-closing only where `/` meets `>`.
	if (source.slice(end - 2, end) !== "/>") {
		throw new Error(`self-closing tag at ${start} does not end "/>"`);
	}
	return tokenText(
		"open",
		[start, end, nameStart, nameEnd, end - 2, end - 1],
		"/"
	);
};

/**
 * An attribute as the HTML and XML token lines hold it: its name's range and
 * its value's, then its quotes' ranges (the closing one where the value is
 * closed) and the quote as the flag.
 * @param {string} source what it was read from
 * @param {number} nameStart where its name starts
 * @param {number} nameEnd where its name ends
 * @param {number} valueStart where its value starts, `-1` without one
 * @param {number} valueEnd where its value ends
 * @param {string} quote the quote around the value, `""` without one
 * @returns {string} the entry
 */
const attributeText = (
	source,
	nameStart,
	nameEnd,
	valueStart,
	valueEnd,
	quote
) => {
	const ranges = [nameStart, nameEnd, valueStart, valueEnd];
	if (quote === "") return tokenText("attr", ranges);
	ranges.push(valueStart - 1, valueStart);
	if (source[valueEnd] === quote) ranges.push(valueEnd, valueEnd + 1);
	return tokenText("attr", ranges, quote);
};

/** @import { HtmlTokenCallbacks } from "../../lib/html/syntax-tokenizer.js" */

/**
 * Every callback the public HTML or XML tokenizer makes, in call order, as one
 * line: each token's kind and offset ranges, then the offset it returns. Each
 * callback returns the offset the tokenizer would advance to without it; with
 * `log`, each call also writes the text it was handed, read off its own input.
 * @see TESTING_DOCS.md#token-lines for what each pair and flag of a token line means
 * @param {string} source a document
 * @param {object} reading how to read it
 * @param {(input: string, pos: number, callbacks: HtmlTokenCallbacks) => number} reading.tokenize the language's `tokenize` or `tokenizeXml`
 * @param {Record<number, string>} reading.quotes each `Quote` as the flag an attribute takes
 * @param {HtmlTokenCallbacks=} reading.options what else the tokenizer is given, such as `fragmentContext`
 * @param {number=} reading.pos where it starts reading
 * @param {("every open tag" | "the first open tag")=} reading.skipsAfter the open tags whose callback answers one past their end
 * @param {string[]=} reading.log receives each call's kind and text
 * @returns {string} the token line
 */
const markupTokenLine = (
	source,
	{ tokenize, quotes, options, pos = 0, skipsAfter, log }
) => {
	/** @type {string[]} */
	const out = [];
	let opened = 0;
	/**
	 * @param {string} kind the callback
	 * @param {string} input the text it was handed
	 * @param {number} start where its token starts
	 * @param {number} end where it ends
	 * @returns {void}
	 */
	const record = (kind, input, start, end) => {
		if (log !== undefined) {
			log.push(`${kind} ${JSON.stringify(input.slice(start, end))}`);
		}
	};
	const end = tokenize(source, pos, {
		...options,
		text: (input, start, end) => {
			out.push(tokenText("text", [start, end]));
			record("text", input, start, end);
			return end;
		},
		comment: (input, start, end, dataStart, dataEnd) => {
			out.push(commentText(input, start, end, dataStart, dataEnd));
			record("comment", input, dataStart, dataEnd);
			return end;
		},
		openTag: (input, start, end, nameStart, nameEnd, selfClosing) => {
			out.push(openTagText(input, start, end, nameStart, nameEnd, selfClosing));
			record("open", input, nameStart, nameEnd);
			opened++;
			return skipsAfter === "every open tag" ||
				(skipsAfter === "the first open tag" && opened === 1)
				? end + 1
				: end;
		},
		closeTag: (input, start, end, nameStart, nameEnd) => {
			out.push(tokenText("close", [start, end, nameStart, nameEnd]));
			record("close", input, nameStart, nameEnd);
			return end;
		},
		attribute: (input, nameStart, nameEnd, valueStart, valueEnd, quote) => {
			const flag = quotes[quote];
			out.push(
				attributeText(input, nameStart, nameEnd, valueStart, valueEnd, flag)
			);
			record("attr", input, nameStart, nameEnd);
			if (valueStart === -1) return nameEnd;
			record("value", input, valueStart, valueEnd);
			return flag === "" ? valueEnd : valueEnd + 1;
		},
		doctype: (
			input,
			start,
			end,
			nameStart,
			nameEnd,
			publicStart,
			publicEnd,
			systemStart,
			systemEnd,
			forceQuirks,
			subsetStart,
			subsetEnd
		) => {
			const ranges = [
				start,
				end,
				nameStart,
				nameEnd,
				publicStart,
				publicEnd,
				systemStart,
				systemEnd
			];
			// Only XML's tokenizer reads an internal subset.
			if (subsetStart !== undefined) {
				ranges.push(subsetStart, /** @type {number} */ (subsetEnd));
			}
			out.push(tokenText("doctype", ranges, forceQuirks ? "!" : ""));
			record("doctype", input, start, end);
			return end;
		},
		parseError: (input, code, start, end, severity) => {
			out.push(tokenText(severity, [start, end], `:${code}`));
			record(code, input, start, end);
		}
	});
	out.push(`end=${end}`);
	return out.join(" ");
};

/**
 * @template T
 * @param {T} err what a read threw
 * @returns {err is T & Error} whether it ran out of stack, as the engine or a parser's own refusal says
 */
const isStackOverflow = (err) =>
	(err instanceof RangeError && /call stack/i.test(err.message)) ||
	(err instanceof Error && err.message.startsWith("Not enough stack space"));

/**
 * What a read answers, or `OVERFLOW` where it runs out of stack: where that
 * happens and how the engine words it differ between engines.
 * @template T
 * @param {() => T} read the read
 * @returns {T | string} its answer, or `OVERFLOW`
 */
const unlessOverflow = (read) => {
	try {
		return read();
	} catch (err) {
		if (isStackOverflow(err)) return OVERFLOW;
		throw err;
	}
};

/**
 * @param {() => string} read what to run
 * @returns {string} its answer, or the error it throws; `OVERFLOW` for one out of stack
 */
const answerOf = (read) => {
	try {
		return read();
	} catch (err) {
		if (isStackOverflow(err)) return OVERFLOW;
		return `throws: ${/** @type {Error} */ (err).message}`;
	}
};

/**
 * @param {{ [key: string]: SpecValue }} object a JSON object a fixture wrote
 * @param {Set<string>} keys the keys it may hold
 * @param {string} what what it is, for the error
 * @returns {void}
 */
const checkKeys = (object, keys, what) => {
	for (const key of Object.keys(object)) {
		if (!keys.has(key)) throw new Error(`unknown ${what} key "${key}"`);
	}
};

/**
 * @param {Record<string, number>} table a language's `NodeType`, `Flag`, `Field` or `Part`
 * @param {string} name a member's name
 * @param {string} what the table's name, for the error
 * @returns {number} the member
 */
const enumValue = (table, name, what) => {
	if (!Object.prototype.hasOwnProperty.call(table, name)) {
		throw new Error(`unknown ${what} "${name}"`);
	}
	return table[name];
};

/**
 * @param {SyntaxEnums} enums the language's enums
 * @param {number} type a node type
 * @returns {string} its `NodeType` name
 */
const typeName = (enums, type) =>
	/** @type {string} */ (
		Object.keys(enums.NodeType).find((name) => enums.NodeType[name] === type)
	);

/**
 * @param {ReadValue} value a read off a node
 * @returns {string} it as a log line holds it
 */
const valueText = (value) => {
	if (typeof value === "bigint") return `${value}n`;
	if (value === undefined) return "undefined";
	return JSON.stringify(value);
};

/** @typedef {"name" | "value" | "source" | "range" | "loc" | "childCount"} PlainField */
/** @typedef {"rangeOf" | "startOf" | "endOf" | "textOf" | "sourceOf"} PartField */

/** @type {Set<string>} */
const PLAIN_FIELDS = new Set([
	"name",
	"value",
	"source",
	"range",
	"loc",
	"childCount"
]);

/** @type {Set<string>} */
const PART_FIELDS = new Set([
	"rangeOf",
	"startOf",
	"endOf",
	"textOf",
	"sourceOf"
]);

/**
 * One read a visit's `fields` list names, made on a path: `name`, `value`,
 * `source`, `range`, `loc`, `childCount`, `index` and `parent`, and `flag:`,
 * `fieldCount:` or a part read (`rangeOf:`, `startOf:`, `endOf:`, `textOf:`,
 * `sourceOf:`) with its member.
 * @param {string} field the read's name
 * @param {SyntaxEnums} enums the language's enums
 * @returns {FieldRead} the read
 */
const fieldRead = (field, enums) => {
	const colon = field.indexOf(":");
	if (colon === -1) {
		if (PLAIN_FIELDS.has(field)) {
			const plain = /** @type {PlainField} */ (field);
			return (reader, node) => reader[plain](node);
		}
		if (field === "index") return (reader) => reader.index;
		if (field === "parent") {
			return (reader) =>
				reader.parent === null
					? null
					: typeName(enums, reader.type(reader.parent));
		}
		throw new Error(`unknown field "${field}"`);
	}
	const method = field.slice(0, colon);
	const member = field.slice(colon + 1);
	if (method === "flag") {
		const flag = enumValue(enums.Flag, member, "Flag");
		return (reader, node) => reader.flag(flag, node);
	}
	if (method === "fieldCount") {
		const id = enumValue(enums.Field, member, "Field");
		return (reader, node) => reader.fieldCount(id, node);
	}
	if (!PART_FIELDS.has(method)) throw new Error(`unknown field "${field}"`);
	const part = enumValue(enums.Part, member, "Part");
	if (method !== "sourceOf") {
		const read = /** @type {Exclude<PartField, "sourceOf">} */ (method);
		return (reader, node) => reader[read](part, node);
	}
	return (reader, node) => {
		const range = reader.rangeOf(part, node);
		return range === null ? null : reader.source(range[0], range[1]);
	};
};

/**
 * @param {NodeReader} reader a path, or `A`
 * @param {number | undefined} node the node `A` reads, undefined on a path
 * @param {string} name the node's type name
 * @param {[string, FieldRead][]} reads the `fields` reads
 * @returns {string} the node as a log line holds it
 */
const nodeLine = (reader, node, name, reads) => {
	let line = `${name}[${reader.start(node)},${reader.end(node)}]`;
	for (const [field, read] of reads) {
		line += ` ${field}=${valueText(read(reader, node))}`;
	}
	return line;
};

/** @type {Set<string>} */
const VISIT_KEYS = new Set(["types", "fields", "exit", "at"]);
/** @type {Set<string>} */
const ACTION_KEYS = new Set([
	"type",
	"on",
	"name",
	"source",
	"index",
	"nth",
	"do",
	"with",
	"args"
]);
/** @type {Set<string>} */
const ACTIONS = new Set([
	"skipChildren",
	"stop",
	"remove",
	"replace",
	"replaceWith",
	"insert",
	"setName",
	"setValue",
	"setFlag",
	"setText",
	"replaceText"
]);

/**
 * The node an action's `{ "node" }` names, seen from the one visited: `self`,
 * `parent`, `ancestor:<depth>`, `child:<i>` or `<Field>:<i>`, the last two
 * after any of these and a space, as in `parent params:0`.
 * @param {WalkPath} path the path
 * @param {string} name the node's name
 * @param {SyntaxEnums} enums the language's enums
 * @returns {number} the node
 */
const nodeOf = (path, name, enums) => {
	/** @type {number | null} */
	let node = path.node;
	for (const step of name.split(" ", 9)) {
		const [what, at = "0"] = step.split(":", 2);
		if (what === "parent") {
			node = path.parent;
		} else if (what === "ancestor") {
			node = path.ancestor(Number(at));
		} else if (what === "child") {
			node = path.children(node)[Number(at)];
		} else if (what !== "self") {
			const field = enumValue(enums.Field, what, "Field");
			node = path.field(Number(at), field, node);
		}
		if (typeof node !== "number") throw new Error(`no node "${name}" here`);
	}
	return node;
};

/**
 * @param {ActionArgument} value an action's argument
 * @param {WalkPath} path the path it acts through
 * @param {SyntaxEnums} enums the language's enums
 * @returns {FixtureExport} what the path method is given
 */
const argumentOf = (value, path, enums) => {
	if (Array.isArray(value)) {
		return value.map((one) => argumentOf(one, path, enums));
	}
	if (value === null || typeof value !== "object") return value;
	const [[kind, given]] = Object.entries(value);
	const name = /** @type {string} */ (given);
	switch (kind) {
		case "Field":
			return enumValue(enums.Field, name, kind);
		case "Flag":
			return enumValue(enums.Flag, name, kind);
		case "Part":
			return enumValue(enums.Part, name, kind);
		case "node":
			return nodeOf(path, name, enums);
		case "bigint":
			return BigInt(name);
		case "regexp":
			return new RegExp(name, /** @type {string | undefined} */ (value.flags));
		default:
			throw new Error(`unknown argument "${kind}"`);
	}
};

/**
 * @param {VisitAction} action a visit action
 * @returns {Exclude<VisitAction["do"], "replace">} the path member it calls: `replace` writes text through `replaceWith`
 */
const methodOf = (action) =>
	action.do === "replace" ? "replaceWith" : action.do;

/**
 * Visitors that log each call `spec` asks for into `log`, one line each:
 * `Type[start,end]` and its `fields` on enter, `/Type` on exit, then `!` and
 * each action of `at` the call took, with the error of one it refused. A `fixture.js` export `spec` names is
 * called with `log` and `enums` and returns the visitor map itself.
 * @param {VisitSpec | FixtureRef} spec what to visit, log and do
 * @param {SyntaxEnums} enums the language's enums
 * @param {string[]} log where each call is written
 * @returns {Visitors} the visitor map
 */
const visitorsOf = (spec, enums, log) => {
	if (spec instanceof FixtureRef) {
		if (typeof spec.value !== "function") {
			throw new Error('"visit" names a function of fixture.js');
		}
		return /** @type {VisitorsExport} */ (spec.value)(log, enums);
	}
	checkKeys(spec, VISIT_KEYS, "visit");
	const {
		types = Object.keys(enums.NodeType),
		fields = [],
		exit = true,
		at = []
	} = spec;
	/** @type {[string, FieldRead][]} */
	const reads = fields.map((field) => [field, fieldRead(field, enums)]);
	for (const action of at) {
		checkKeys(action, ACTION_KEYS, "visit action");
		enumValue(enums.NodeType, action.type, "NodeType");
		const method = methodOf(action);
		if (
			!ACTIONS.has(action.do) ||
			// Only a path writes into a copy print, so `A` has no such member.
			(method !== "replaceText" && typeof enums.A[method] !== "function")
		) {
			throw new Error(`a path here cannot "${action.do}"`);
		}
		const on = action.on || "enter";
		if (on !== "enter" && on !== "exit") throw new Error(`unknown on "${on}"`);
		if ((action.do === "replace") !== (typeof action.with === "string")) {
			throw new Error('"with" is the text "replace" writes, and only that');
		}
	}
	/** @type {Map<VisitAction, number>} */
	const seen = new Map();
	/**
	 * @param {VisitAction} action an action of `at`
	 * @param {NodeReader} path the path it is offered
	 * @returns {boolean} whether the node is the one it names
	 */
	const matches = (action, path) => {
		if (
			(action.name !== undefined && path.name() !== action.name) ||
			(action.source !== undefined &&
				!path.source().startsWith(action.source)) ||
			(action.index !== undefined && path.index !== action.index)
		) {
			return false;
		}
		if (action.nth === undefined) return true;
		const nth = seen.get(action) || 0;
		seen.set(action, nth + 1);
		return nth === action.nth;
	};
	/** @type {Visitors} */
	const visitors = {};
	// The nodes a replacement put in, by id and start, as a recycled id starts
	// elsewhere: the walk visits them, and an action matching one again loops.
	/** @type {Set<string>} */
	const added = new Set();
	/**
	 * @param {NodeReader} path the path
	 * @param {number} node a node a replacement put in
	 * @returns {void}
	 */
	const addTree = (path, node) => {
		added.add(`${node}:${path.start(node)}`);
		for (const child of path.children(node)) addTree(path, child);
	};
	for (const name of types) {
		const mine = at.filter((action) => action.type === name);
		/**
		 * @param {"enter" | "exit"} on which call this is
		 * @param {WalkPath} path its path
		 * @param {string} line what it logs before its actions
		 * @param {boolean} logs whether it logs one that takes no action
		 * @returns {void}
		 */
		const call = (on, path, line, logs) => {
			/** @type {string[]} */
			const done = [];
			const own = added.has(`${path.node}:${path.start()}`);
			// Asked before any of them changes what the others match.
			const due = mine.filter(
				(action) =>
					(action.on || "enter") === on && !own && matches(action, path)
			);
			for (const action of due) {
				let refused = "";
				try {
					const args =
						action.do === "replace"
							? [/** @type {string} */ (action.with)]
							: (action.args || []).map((one) => argumentOf(one, path, enums));
					const edit =
						/** @type {(...given: FixtureExport[]) => number[] | void} */ (
							path[methodOf(action)]
						);
					const put = edit.apply(path, args);
					if (Array.isArray(put)) for (const node of put) addTree(path, node);
				} catch (err) {
					refused = `: ${/** @type {Error} */ (err).message}`;
				}
				done.push(`!${action.do}${refused}`);
			}
			if (logs || done.length !== 0) log.push([line, ...done].join(" "));
		};
		const type = enumValue(enums.NodeType, name, "NodeType");
		visitors[type] = {
			enter: (path) =>
				call("enter", path, nodeLine(path, undefined, name, reads), true)
		};
		if (exit || mine.some((action) => action.on === "exit")) {
			visitors[type].exit = (path) => call("exit", path, `/${name}`, exit);
		}
	}
	return visitors;
};

/**
 * @param {SyntaxEnums} enums the language's enums
 * @param {string} input a parse's input
 * @returns {number[]} where each line starts, as the language's `loc` counts lines
 */
const lineStartsOf = (enums, input) => {
	// WHY: CSS preprocessing makes a form feed a newline and JavaScript ends a
	// line at U+2028 and U+2029 too; HTML and XML end one only at CR and LF.
	const breaks =
		"Stylesheet" in enums.NodeType
			? /\r\n|[\n\r\f]/g
			: "Program" in enums.NodeType
				? /\r\n|[\n\r\u2028\u2029]/g
				: "Root" in enums.NodeType
					? /\r\n|[\n\r]/g
					: /\r\n|[\n\r]/g;
	const starts = [0];
	let match;
	while ((match = breaks.exec(input)) !== null) {
		starts.push(match.index + match[0].length);
	}
	return starts;
};

/**
 * @param {number[]} lineStarts where each line of the input starts
 * @param {number} offset an offset in the input
 * @returns {[number, number]} its line, from 1, and column, from 0
 */
const lineColumnOf = (lineStarts, offset) => {
	let low = 0;
	let high = lineStarts.length - 1;
	while (low < high) {
		const middle = (low + high + 1) >> 1;
		if (lineStarts[middle] <= offset) low = middle;
		else high = middle - 1;
	}
	return [low + 1, offset - lineStarts[low]];
};

/**
 * Throws where a read the tree line leaves out disagrees with the ones it
 * shows: `range`, `loc`, `source` and `childCount` with the node's offsets and
 * children, and `startOf`/`endOf` of each part with its `rangeOf`.
 * @param {SyntaxEnums} enums the language's enums, `A` among them
 * @param {number} node a node
 * @param {number[]} lineStarts where each line of the parse's input starts
 * @returns {void}
 */
const checkReads = (enums, node, lineStarts) => {
	const { A } = enums;
	const start = A.start(node);
	const end = A.end(node);
	/**
	 * Compares values as they are: a node's source holds that of every node in
	 * it, so writing each as JSON to compare it is quadratic in the depth.
	 * @param {string} read what was read
	 * @param {string | number | number[]} given what it answered
	 * @param {string | number | number[]} expected what the tree line says
	 * @returns {void}
	 */
	const check = (read, given, expected) => {
		if (
			Array.isArray(given) && Array.isArray(expected)
				? given.length === expected.length &&
					given.every((item, i) => item === expected[i])
				: given === expected
		) {
			return;
		}
		throw new Error(
			`${read} of node ${node} [${start},${end}] reads ${JSON.stringify(
				given
			)}, its tree line says ${JSON.stringify(expected)}`
		);
	};
	check("range", A.range(node), [start, end]);
	check("loc", A.loc(node), [
		...lineColumnOf(lineStarts, start),
		...lineColumnOf(lineStarts, end)
	]);
	check("source", A.source(node), A.source(start, end));
	check("childCount", A.childCount(node), [...A.children(node)].length);
	for (const part of Object.keys(enums.Part)) {
		const range = A.rangeOf(enums.Part[part], node);
		const [from, to] = range === null ? [-1, -1] : range;
		const partStart = A.startOf(enums.Part[part], node);
		const partEnd = A.endOf(enums.Part[part], node);
		if (partStart !== from || partEnd !== to) {
			check(`startOf/endOf:${part}`, [partStart, partEnd], [from, to]);
		}
	}
};

/**
 * Writes a parse's nodes and every node under them, one line each, indented by
 * depth: `field[i]: Type[start,end]`, then `name=`, `value=`, each set flag and
 * each part, read through `A` for every member of the language's enums.
 * @see TESTING_DOCS.md#tree-lines for what each piece of a tree line means
 * @param {SyntaxEnums} enums the language's enums, `A` among them
 * @param {number[]} roots what the entry point returned
 * @param {(piece: string) => void} write takes the text, piece by piece
 * @returns {void}
 */
const writeSyntaxTree = (enums, roots, write) => {
	const { A } = enums;
	const flags = Object.keys(enums.Flag);
	const fields = Object.keys(enums.Field);
	const parts = Object.keys(enums.Part);
	/** @type {Map<number, string>} */
	const types = new Map();
	for (const name of Object.keys(enums.NodeType)) {
		types.set(enums.NodeType[name], name);
	}
	const lineStarts = lineStartsOf(enums, A.source(0, Number.MAX_SAFE_INTEGER));
	/** @type {[number, number, string][]} */
	const work = [];
	for (let i = roots.length - 1; i >= 0; i--) work.push([roots[i], 0, ""]);
	let first = true;
	// Iterative, as a tree the parser built deeper than the stack still prints.
	while (work.length > 0) {
		const [node, depth, label] = /** @type {[number, number, string]} */ (
			work.pop()
		);
		let line = `${first ? "" : "\n"}${"  ".repeat(depth)}${
			label === "" ? "" : `${label}: `
		}`;
		first = false;
		// Node 0 is none: an array pattern's hole, say.
		if (node === 0) {
			write(`${line}null`);
			continue;
		}
		line += `${types.get(A.type(node))}[${A.start(node)},${A.end(node)}]`;
		checkReads(enums, node, lineStarts);
		const name = A.name(node);
		if (name !== undefined && name !== null && name !== "") {
			line += ` name=${valueText(name)}`;
		}
		const value = A.value(node);
		// A RegExp is null where this Node.js can't build it; `raw` spells it.
		if (
			value !== undefined &&
			value !== null &&
			value !== "" &&
			!(value instanceof RegExp)
		) {
			line += ` value=${valueText(value)}`;
		}
		for (const flag of flags) {
			if (A.flag(enums.Flag[flag], node)) line += ` ${flag}`;
		}
		for (const part of parts) {
			const range = A.rangeOf(enums.Part[part], node);
			if (range !== null) {
				line += ` ${part}[${range[0]},${range[1]}]`;
				continue;
			}
			const text = A.textOf(enums.Part[part], node);
			if (text !== null && text !== undefined) {
				line += ` ${part}=${valueText(text)}`;
			}
		}
		write(line);
		// Each field's nodes keep their order, a DOM's included; the fields go
		// in the order their first nodes start, then the children none holds.
		/** @type {[number, string][][]} */
		const groups = [];
		/** @type {Set<number>} */
		const held = new Set();
		for (const field of fields) {
			const count = A.fieldCount(enums.Field[field], node);
			/** @type {[number, string][]} */
			const group = [];
			for (let i = 0; i < count; i++) {
				const child = A.field(i, enums.Field[field], node);
				held.add(child);
				group.push([child, count === 1 ? field : `${field}[${i}]`]);
			}
			if (count > 0) groups.push(group);
		}
		/** @type {[number, string][]} */
		const rest = [];
		for (const child of A.children(node)) {
			if (!held.has(child)) rest.push([child, ""]);
		}
		groups.sort((a, b) => A.start(a[0][0]) - A.start(b[0][0]));
		if (rest.length > 0) groups.push(rest);
		for (let g = groups.length - 1; g >= 0; g--) {
			const group = groups[g];
			for (let i = group.length - 1; i >= 0; i--) {
				work.push([group[i][0], depth + 1, group[i][1]]);
			}
		}
	}
};

/**
 * A parse's tree as `writeSyntaxTree` writes it, in one string.
 * @param {SyntaxEnums} enums the language's enums, `A` among them
 * @param {number[]} roots what the entry point returned
 * @returns {string} one line per node
 */
const syntaxTreeText = (enums, roots) => {
	/** @type {string[]} */
	const pieces = [];
	writeSyntaxTree(enums, roots, (piece) => {
		pieces.push(piece);
	});
	return pieces.join("");
};

/** @type {Set<string>} */
const RUN_KEYS = new Set(["entry", "options", "visit", "pos", "check"]);

/**
 * What one `parse.json` run snapshots: what its entry answers, then the
 * callbacks it made where `visit` is `true` (`callbacks`), then what its
 * `check` returns for those values (`check`). A name or key the entry does not
 * take throws.
 * @param {Record<string, ParseEntry>} entries the language's entry points, its document parse first
 * @param {string} source the fixture's input
 * @param {ParseRun} run the run
 * @returns {SnapshotEntry[]} the values to snapshot, in order
 */
const readRun = (entries, source, run) => {
	checkKeys(run, RUN_KEYS, "parse.json");
	const {
		entry = Object.keys(entries)[0],
		options = {},
		visit = false,
		pos = 0,
		check
	} = run;
	if (!Object.prototype.hasOwnProperty.call(entries, entry)) {
		throw new Error(
			`unknown entry "${entry}", not one of ${Object.keys(entries).join(", ")}`
		);
	}
	const { read, records = false, positions = false } = entries[entry];
	if (visit && !records) {
		throw new Error(`"${entry}" makes no callbacks to visit`);
	}
	if (pos !== 0 && !positions) throw new Error(`"${entry}" takes no pos`);
	/** @type {string[] | undefined} */
	const log = visit ? [] : undefined;
	const values = read(
		source,
		/** @type {FixtureOptions} */ (resolveRefs(options)),
		log,
		{ pos }
	);
	if (log !== undefined) values.push(["callbacks", log.join(" ")]);
	if (check !== undefined) {
		const answers = values.map(([, value]) => value);
		values.push([
			"check",
			summaryText(checkOf(check)(answers, { source, spec: run }))
		]);
	}
	return values.map(([label, value]) => [
		label,
		generated.has(source) ? snapshotOf(source, value) : snapshotText(value)
	]);
};

// What JSON leaves as it is and a snapshot would hide.
const HIDDEN_RE = /[\u007F-\u00A0\u2028\u2029\u212A\uFEFF]/g;

/**
 * @param {JsonValue | undefined} value an argument or an answer
 * @returns {string} it as JSON holding no hidden character
 */
const visibleJson = (value) =>
	(JSON.stringify(value) || "undefined").replace(
		HIDDEN_RE,
		(one) => `\\u${one.charCodeAt(0).toString(16).padStart(4, "0")}`
	);

/**
 * Each call of a fixture's `calls.json` with what it answers, beside the same
 * with what it owes. A name no module exports as a function throws.
 * @template M
 * @param {HelperCalls} calls the calls
 * @param {M[]} modules the modules holding the helpers, the first naming one wins
 * @returns {{ answered: string[], owed: string[] }} each list, a line per call
 */
const answerCalls = (calls, modules) => {
	/** @type {string[]} */
	const answered = [];
	/** @type {string[]} */
	const owed = [];
	for (const [name, runs] of Object.entries(calls)) {
		const key = /** @type {keyof M} */ (name);
		const holder = modules.find((one) =>
			Object.prototype.hasOwnProperty.call(one, key)
		);
		if (!holder || typeof holder[key] !== "function") {
			throw new Error(`unknown helper "${name}"`);
		}
		const helper = /** @type {(...args: JsonValue[]) => JsonValue} */ (
			holder[key]
		);
		for (const [args, answer] of runs) {
			const call = `${name}(${args.map(visibleJson).join(", ")}) = `;
			answered.push(call + visibleJson(helper(...args)));
			owed.push(call + visibleJson(answer));
		}
	}
	return { answered, owed };
};

/**
 * Visitors logging each node a walk enters as its type, name and range, and
 * each one it leaves as `/` and its type, for a print set's `visit: true`.
 * @param {SyntaxEnums} enums the language's enums
 * @param {string[]} out where each call is logged
 * @returns {Visitors} a visitor for every node type
 */
const compactVisitors = (enums, out) => {
	/** @type {Visitors} */
	const visitors = {};
	for (const [name, type] of Object.entries(enums.NodeType)) {
		visitors[type] = {
			enter: (path) => {
				const nodeName = path.name();
				out.push(
					`${name}${
						nodeName ? `(${nodeName})` : ""
					}[${path.start()},${path.end()}]`
				);
			},
			exit: () => {
				out.push(`/${name}`);
			}
		};
	}
	return visitors;
};

/**
 * A print set as the printer takes it: a `renderEmbeddedSource` name (or
 * `{ name, options }`) becomes that renderer of `embeddedRenderers.js`,
 * `{ "regexp": source, "flags"?: flags }` anywhere becomes a RegExp, and
 * `{ "fixture": "<export>" }` anywhere that export of `fixture.js`.
 * @param {PrintOptionSet} given the set as its `options.json` holds it
 * @returns {{ options: PrintOptions, log: string[] | undefined }} the options, and what a recording renderer is offered, to snapshot after the print
 */
const printOptions = (given) => {
	/** @type {string[]} */
	const log = [];
	let records = false;
	/**
	 * @param {SpecValue} value a JSON value
	 * @returns {FixtureExport} it with every RegExp and renderer in place
	 */
	const revive = (value) => {
		if (value instanceof FixtureRef) return value.value;
		if (Array.isArray(value)) return value.map(revive);
		if (value === null || typeof value !== "object") return value;
		const object = value;
		const keys = Object.keys(object);
		if (
			typeof object.regexp === "string" &&
			keys.every((key) => key === "regexp" || key === "flags")
		) {
			return new RegExp(
				object.regexp,
				/** @type {string | undefined} */ (object.flags)
			);
		}
		/** @type {Record<string, FixtureExport>} */
		const out = {};
		for (const key of keys) {
			if (
				key === "renderEmbeddedSource" &&
				!(object[key] instanceof FixtureRef)
			) {
				const renderer = namedRenderer(
					/** @type {RendererName} */ (object[key]),
					log
				);
				records = records || renderer.records;
				out[key] = renderer.render;
			} else {
				out[key] = revive(object[key]);
			}
		}
		return out;
	};
	const options = /** @type {PrintOptions} */ (revive(given));
	return { options, log: records ? log : undefined };
};

/** @typedef {{ code: string, map: SourceMap | undefined }} PrintedFixture */

/**
 * A language's `SourceProcessor` as `printFixture` calls it.
 * @typedef {object} FixtureProcessor
 * @property {(source: string, options: PrintOptions) => PrintedFixture} print prints the source
 * @property {(source: string, options: PrintOptions & { tree: true }) => { tree: KeptTree }} keep keeps the source's tree
 * @property {(tree: KeptTree, options: PrintOptions) => PrintedFixture} reprint prints a kept tree
 */

/**
 * Prints a fixture from its source and again from its kept tree, which owes
 * the same code and source map.
 * @param {() => FixtureProcessor} create makes a fresh processor
 * @param {string} source the fixture's source
 * @param {PrintOptionSet} set the option set
 * @returns {{ code: () => string, log: string[] | undefined, direct: string, kept: string }} the source's print, thrown again where it threw, what its renderer was offered, and both prints as text
 */
const printFixture = (create, source, set) => {
	const { options, log } = printOptions(set);
	/** @type {PrintedFixture | undefined} */
	let printed;
	/** @type {Error | undefined} */
	let error;
	/**
	 * @param {PrintedFixture} result a print
	 * @returns {string} its code and source map
	 */
	const textOf = ({ code, map }) => `${code}\n${JSON.stringify(map) || ""}`;
	const direct = answerOf(() => {
		try {
			printed = create().print(source, options);
		} catch (err) {
			error = /** @type {Error} */ (err);
			throw err;
		}
		return textOf(printed);
	});
	// A copy print reads the source's own text, so it takes no kept tree. A
	// fixture's `compile.json` can ask for one, which `PrintOptionSet` leaves out.
	/** @type {string} */
	const mode = set.mode;
	const kept =
		mode === "copy"
			? direct
			: answerOf(() => {
					const processor = create();
					// Fresh options each time: a compressing print writes to its `format`, and
					// a renderer's offers must stay out of the first print's log.
					const { tree } = processor.keep(source, {
						...printOptions(set).options,
						tree: true
					});
					try {
						return textOf(processor.reprint(tree, printOptions(set).options));
					} finally {
						tree.release();
					}
				});
	return {
		code: () => {
			if (printed === undefined) throw error;
			return printed.code;
		},
		log,
		direct,
		kept
	};
};

/** @type {["warnings", "errors", "extractedComments"]} */
const REPORTED = ["warnings", "errors", "extractedComments"];

/** @type {Set<string>} */
const MINIMIZER_KEYS = new Set([
	"extractComments",
	"sourceMap",
	"buffer",
	"asset"
]);

/**
 * @param {PrintOptionSet} set a print set
 * @returns {boolean} whether `readPrint` prints it, as `print`, `map`, `visit`, `minimizer` or `check` asks
 */
const declaresPrint = (set) =>
	"print" in set ||
	"map" in set ||
	"visit" in set ||
	"minimizer" in set ||
	"check" in set;

/**
 * A reported error as its text, or only its name where the engine throws it,
 * as V8 and JavaScriptCore word those messages differently.
 * @param {Error | string} value what a minimizer reported
 * @returns {string} its text
 */
const reportText = (value) =>
	value instanceof TypeError ||
	value instanceof RangeError ||
	value instanceof ReferenceError
		? value.name
		: String(value);

/**
 * @param {string} key a key
 * @template T
 * @param {T} value its value
 * @returns {T | string} an Error as its text, everything else as it is
 */
const errorText = (key, value) =>
	value instanceof Error ? reportText(value) : value;

/**
 * A print's code, then each non-empty value it returned beside it under a
 * `── <key>` line: a list one item per line as `reportText` writes it, anything
 * else as JSON.
 * @param {MinimizerResult} result what the print returned
 * @param {boolean} minimizes whether a minimizer returned it, whose every key is read
 * @returns {string} the `code` entry
 */
const codeText = (result, minimizes) => {
	let text = String(result.code);
	const keys = /** @type {(keyof MinimizerResult)[]} */ (
		minimizes ? Object.keys(result) : REPORTED
	);
	for (const key of keys) {
		const value = result[key];
		if (key === "code" || value === undefined || value === null) continue;
		if (Array.isArray(value)) {
			if (value.length === 0) continue;
			text += `\n── ${key}\n${value.map(reportText).join("\n")}`;
		} else {
			text += `\n── ${key}\n${JSON.stringify(value, errorText)}`;
		}
	}
	return text;
};

/**
 * A source map as one line per mapping: the printed text it covers, then the
 * line and column it comes from and the name it carries.
 * @param {string} code what was printed
 * @param {SourceMap} map its source map
 * @returns {string} the `map` entry
 */
const mapText = (code, map) => {
	/** @type {string[]} */
	const out = [];
	new SourceMapSource(code, map.file, map).streamChunks(
		{ columns: true },
		(chunk, line, column, source, fromLine, fromColumn, name) => {
			const from = source === -1 ? "nothing" : `${fromLine}:${fromColumn}`;
			const text = /** @type {string} */ (chunk).replace(/\n/g, "\\n");
			out.push(
				`${line}:${column} ${text} <- ${from}${
					name === -1 ? "" : ` ${map.names[name]}`
				}`
			);
		},
		() => {},
		() => {}
	);
	return out.join("\n");
};

/**
 * What a print set with `print`, `map`, `visit`, `minimizer` or `check`
 * snapshots: the code and what the print returned beside it, or what it throws
 * (`code`), its source map (`map`), then what `check` returns for the printer's result (`check`), then the
 * `visit` log (`visits`), then a recording renderer's offers (`offers`).
 * @param {Printers} printers the language's printers
 * @param {string} dir the fixture's directory, which `minimizer.sourceMap` is read from
 * @param {string} source the fixture's input
 * @param {PrintSet} set the print set
 * @returns {Promise<SnapshotEntry[]>} the values to snapshot, in order
 */
const readPrint = async (printers, dir, source, set) => {
	const {
		print = "process",
		map: maps,
		visit,
		minimizer,
		check,
		...rest
	} = set;
	const checks = check === undefined ? undefined : checkOf(check);
	const names = ["process", "processAsync", printers.minimizer];
	if (!names.includes(print)) {
		throw new Error(`unknown print "${print}", not one of ${names.join(", ")}`);
	}
	const minimizes = print === printers.minimizer;
	if (visit !== undefined && minimizes) {
		throw new Error(`"${print}" takes no visitors`);
	}
	if (maps !== undefined && minimizes) {
		throw new Error('"map" is for a print that takes no asset');
	}
	if (minimizer !== undefined && !minimizes) {
		throw new Error(`"minimizer" needs print "${printers.minimizer}"`);
	}
	const { options: given, log } = printOptions(
		maps === undefined
			? rest
			: /** @type {PrintOptionSet} */ ({
					source: printers.asset,
					content: source,
					...rest
				})
	);
	const options =
		printers.prepare === undefined
			? given
			: { ...given, ...printers.prepare(given) };
	/** @type {string[]} */
	const visits = [];
	// The compact walk of `visit: true` is one line, a spec's a line per call.
	const separator = visit === true ? " " : "\n";
	const visitors =
		visit === undefined
			? undefined
			: visit === true
				? compactVisitors(printers.enums, visits)
				: visitorsOf(visit, printers.enums, visits);
	const call = minimizer || {};
	checkKeys(call, MINIMIZER_KEYS, "minimizer");
	const inputMap =
		call.sourceMap === undefined
			? undefined
			: JSON.parse(fs.readFileSync(path.join(dir, call.sourceMap), "utf8"));
	const extractComments =
		call.extractComments === undefined
			? undefined
			: /** @type {PrintOptionSet & { extractComments: ExtractComments }} */ (
					printOptions(
						/** @type {PrintOptionSet & { extractComments: SpecValue }} */ ({
							extractComments: call.extractComments
						})
					).options
				).extractComments;
	/** @type {SnapshotEntry[]} */
	const values = [];
	// The entry a throw stands in for: the code's until the check runs.
	let step = "code";
	try {
		/** @type {MinimizerResult | undefined} */
		let result;
		if (minimizes) {
			const asset = call.asset || printers.asset;
			result = await printers.load()(
				{ [asset]: call.buffer ? Buffer.from(source, "utf8") : source },
				inputMap,
				options,
				extractComments
			);
		} else {
			const processor = new printers.Processor();
			if (visitors !== undefined) processor.use(visitors);
			result =
				print === "process"
					? processor.process(source, options)
					: await processor.processAsync(source, options);
		}
		// A set without `mode` only walks, which prints nothing.
		if (result !== undefined) {
			values.push(["code", codeText(result, minimizes)]);
			if (maps !== undefined) {
				const { code, map } = /** @type {{ code: string, map: SourceMap }} */ (
					result
				);
				values.push(["map", mapText(code, map)]);
			}
		}
		if (checks !== undefined) {
			step = "check";
			values.push([
				"check",
				summaryText(
					checks(result, {
						source,
						spec: set,
						visits: visitors === undefined ? undefined : visits.join(separator)
					})
				)
			]);
		}
	} catch (err) {
		values.push([
			step,
			isStackOverflow(err)
				? OVERFLOW
				: `throws: ${/** @type {Error} */ (err).message}`
		]);
	}
	if (visitors !== undefined) {
		values.push(["visits", visits.join(separator)]);
	}
	if (log !== undefined) values.push(["offers", log.join(" ")]);
	return values.map(([label, value]) => [
		label,
		generated.has(source) ? snapshotOf(source, value) : snapshotText(value)
	]);
};

/** The file in a fixture's directory that holds its snapshot entries. */
const SNAPSHOT_FILE = "snapshot.md";

/**
 * A fixture's snapshot file: the entries read from it, those this run wrote,
 * and the tests that wrote them.
 * @typedef {object} FixtureSnapshot
 * @property {string} file its path
 * @property {Map<string, string>} saved the entries the file holds, by key
 * @property {Map<string, string>} written the entries this run wrote, by key
 * @property {Set<string>} tests the tests that ran, by their name inside the fixture
 * @property {boolean} dirty whether the file must be written again
 */

/** @import { SnapshotState } from "jest-snapshot" */
/** @typedef {"all" | "new" | "none"} JestSnapshotUpdate what `-u`, `--ci` or neither asks for */

/** @type {Map<string, FixtureSnapshot>} */
const fixtureSnapshots = new Map();

/**
 * @param {string} value an entry's value
 * @returns {string} a code fence longer than any backtick run in it
 */
const fenceOf = (value) => {
	let longest = 2;
	const runs = value.match(/`+/g);
	if (runs !== null) {
		for (const run of runs) longest = Math.max(longest, run.length);
	}
	return "`".repeat(longest + 1);
};

/**
 * Reads a fixture's snapshot file: `## <key>`, a blank line and the value in a
 * code fence, per entry.
 * @param {string} text the file's text
 * @param {string} file its path, named by a parse failure
 * @returns {Map<string, string>} the entries, by key
 */
const parseSnapshotFile = (text, file) => {
	/** @type {Map<string, string>} */
	const entries = new Map();
	let at = 0;
	while (at < text.length) {
		const header = /^## (.*)\n\n(`{3,})\n/.exec(text.slice(at, at + 4096));
		if (header === null) {
			throw new Error(`${file}: no "## <key>" entry at offset ${at}`);
		}
		const start = at + header[0].length;
		const end = text.indexOf(`\n${header[2]}\n`, start - 1);
		if (end === -1) throw new Error(`${file}: "${header[1]}" is not closed`);
		entries.set(header[1], text.slice(start, end));
		at = end + header[2].length + 2;
		if (text[at] === "\n") at++;
	}
	return entries;
};

/**
 * @param {Map<string, string>} entries the entries, by key, in order
 * @returns {string} the snapshot file holding them
 */
const snapshotFileText = (entries) => {
	/** @type {string[]} */
	const sections = [];
	for (const [key, value] of entries) {
		const fence = fenceOf(value);
		sections.push(`## ${key}\n\n${fence}\n${value}\n${fence}\n`);
	}
	return sections.join("\n");
};

/**
 * @param {string} dir a fixture's directory
 * @returns {FixtureSnapshot} its snapshot file, read on first use
 */
const fixtureSnapshotOf = (dir) => {
	let snapshot = fixtureSnapshots.get(dir);
	if (snapshot === undefined) {
		const file = path.join(dir, SNAPSHOT_FILE);
		snapshot = {
			file,
			saved: fs.existsSync(file)
				? parseSnapshotFile(fs.readFileSync(file, "utf8"), file)
				: new Map(),
			written: new Map(),
			tests: new Set(),
			dirty: false
		};
		fixtureSnapshots.set(dir, snapshot);
	}
	return snapshot;
};

/**
 * Jest's state for the running test: its name, its file's snapshot counters
 * and whether `-t` filters the tests.
 * @returns {{ testName: string, counters: SnapshotState, update: JestSnapshotUpdate, filtered: boolean }} that state
 */
const jestState = () => {
	// Read off the global Jest sets, as the tooling loads this file outside it.
	const { expect } =
		/** @type {typeof globalThis & { expect: typeof import("@jest/globals").expect }} */ (
			globalThis
		);
	// `snapshotState` is Jest's own; `@jest/globals` leaves it out of the type.
	const state =
		/** @type {ReturnType<typeof expect.getState> & { snapshotState: SnapshotState }} */ (
			expect.getState()
		);
	// WHY: jest-circus keeps `-t` on a state under a private symbol; a filtered
	// run must keep the entries of the tests it skipped.
	const circus = Object.getOwnPropertySymbols(globalThis).find(
		(symbol) => String(symbol) === "Symbol(JEST_STATE_SYMBOL)"
	);
	const circusState =
		circus === undefined
			? undefined
			: /** @type {{ testNamePattern?: RegExp | null, hasFocusedTests?: boolean }} */ (
					Reflect.get(globalThis, circus)
				);
	return {
		testName: /** @type {string} */ (state.currentTestName),
		counters: state.snapshotState,
		// a private field of jest-snapshot's, which nothing public tells
		update: /** @type {JestSnapshotUpdate} */ (
			Reflect.get(state.snapshotState, "_updateSnapshot")
		),
		filtered:
			circusState !== undefined &&
			(Boolean(circusState.testNamePattern) ||
				circusState.hasFocusedTests === true)
	};
};

/**
 * The labels a `parse.json` run leaves out where its value is the default
 * one, with the entry that holds that.
 * @type {Record<string, string>}
 */
const DEFAULT_ENTRIES = {
	tokens: "tokenizes: tokens",
	tree: "parses: tree",
	errors: "parses: errors"
};

/**
 * @param {FixtureSnapshot} snapshot a fixture's snapshot entries
 * @param {string} key a default entry, such as `parses: tree`
 * @returns {string | undefined} its value this run, else as saved
 */
const defaultEntryOf = (snapshot, key) => {
	const written = snapshot.written.get(key);
	return written === undefined ? snapshot.saved.get(key) : written;
};

/**
 * The first print's code, which another print's equal code is left out for.
 * @param {FixtureSnapshot} snapshot a fixture's snapshot entries
 * @returns {string | undefined} its key, this run's first print else the first saved
 */
const firstCodeKeyOf = (snapshot) => {
	for (const map of [snapshot.written, snapshot.saved]) {
		for (const key of map.keys()) {
			if (key.startsWith("prints ") && key.endsWith(": code")) return key;
		}
	}
	return undefined;
};

/**
 * Whether a value repeats one a default entry of the fixture shows: a
 * `parse.json` run's tokens, tree or errors, or a later print's code.
 * @param {FixtureSnapshot} snapshot a fixture's snapshot entries
 * @param {string} test the test, without the fixture's name
 * @param {string} label the value's label
 * @param {string} value the value
 * @returns {boolean} whether it is left out
 */
const repeatsDefault = (snapshot, test, label, value) => {
	if (test.startsWith("parses ")) {
		return (
			Object.prototype.hasOwnProperty.call(DEFAULT_ENTRIES, label) &&
			value === defaultEntryOf(snapshot, DEFAULT_ENTRIES[label])
		);
	}
	// The default stays the baseline even when the saved file starts with minify.
	if (
		!test.startsWith("prints ") ||
		label !== "code" ||
		test === 'prints {"mode":"beautify"}'
	) {
		return false;
	}
	const first = firstCodeKeyOf(snapshot);
	return (
		first !== undefined &&
		first !== `${test}: code` &&
		value === defaultEntryOf(snapshot, first)
	);
};

/**
 * Snapshots each of a test's values under its label in the fixture's
 * `snapshot.md`, leaving out an empty one, which reads as missing, and one
 * repeating a default entry (`repeatsDefault`).
 * @see TESTING_DOCS.md#snapshot-entries for what each label holds
 * @param {string} dir the fixture's directory
 * @param {SnapshotEntry[]} entries the labeled values, in order
 * @returns {void}
 */
const snapshotEntries = (dir, entries) => {
	const { testName, counters, update } = jestState();
	const name = path.basename(dir);
	const at = testName.indexOf(` ${name} `);
	if (at === -1) throw new Error(`"${testName}" runs no test of ${name}`);
	const test = testName.slice(at + name.length + 2);
	const snapshot = fixtureSnapshotOf(dir);
	snapshot.tests.add(test);
	/** @type {string[]} */
	const failures = [];
	for (const [label, value] of entries) {
		if (value === "" || repeatsDefault(snapshot, test, label, value)) continue;
		const key = `${test}: ${label}`;
		if (snapshot.written.has(key)) {
			throw new Error(`${name}: "${key}" is written twice`);
		}
		snapshot.written.set(key, value);
		const saved = snapshot.saved.get(key);
		if (saved === value) {
			counters.matched++;
		} else if (saved === undefined && update !== "none") {
			counters.added++;
			snapshot.dirty = true;
		} else if (saved !== undefined && update === "all") {
			counters.updated++;
			snapshot.dirty = true;
		} else {
			counters.unmatched++;
			failures.push(
				saved === undefined
					? `"${key}" is new, and a --ci run writes no snapshot:\n${value}`
					: `"${key}" differs from its snapshot:\n${diff(saved, value)}`
			);
		}
	}
	if (failures.length > 0) {
		throw new Error(`${snapshot.file}\n\n${failures.join("\n\n")}`);
	}
};

/**
 * Writes the snapshot files this test file's runs changed, run after all its
 * tests. An entry its test no longer writes is stale: `-u` removes it, and a
 * `--ci` run fails on it, unless `-t` skipped its test.
 * @returns {void}
 */
const saveFixtureSnapshots = () => {
	const { update, filtered } = jestState();
	/** @type {string[]} */
	const stale = [];
	for (const snapshot of fixtureSnapshots.values()) {
		/** @type {Map<string, string>} */
		const kept = new Map();
		for (const [key, value] of snapshot.saved) {
			if (snapshot.written.has(key)) continue;
			const test = key.slice(0, key.lastIndexOf(": "));
			if (filtered && !snapshot.tests.has(test)) {
				kept.set(key, value);
			} else if (update === "all") {
				snapshot.dirty = true;
			} else {
				stale.push(`${snapshot.file}: ${key}`);
				kept.set(key, value);
			}
		}
		if (!snapshot.dirty) continue;
		// A full update writes the run's order; any other keeps the file's.
		/** @type {Map<string, string>} */
		const entries = new Map();
		if (update !== "all" || filtered) {
			for (const key of snapshot.saved.keys()) {
				const value = snapshot.written.get(key) || kept.get(key);
				if (value !== undefined) entries.set(key, value);
			}
		}
		for (const [key, value] of snapshot.written) entries.set(key, value);
		for (const [key, value] of kept) entries.set(key, value);
		if (entries.size === 0) {
			if (fs.existsSync(snapshot.file)) fs.unlinkSync(snapshot.file);
		} else {
			fs.writeFileSync(snapshot.file, snapshotFileText(entries));
		}
	}
	fixtureSnapshots.clear();
	if (stale.length > 0 && update === "none") {
		throw new Error(
			`${
				stale.length
			} snapshot entries no test writes; run with -u to remove them:\n${stale.join(
				"\n"
			)}`
		);
	}
};

module.exports = {
	BROWSER_RELATIONS,
	INVARIANT_BUDGET,
	OVERFLOW,
	answerCalls,
	answerOf,
	checkReadme,
	commentText,
	declaresPrint,
	enumValue,
	fixture,
	fixtures,
	isStackOverflow,
	markupTokenLine,
	parseSnapshotFile,
	printFixture,
	printOptions,
	readPrint,
	readRun,
	saveFixtureSnapshots,
	snapshotEntries,
	snapshotFileText,
	snapshotOf,
	snapshotOfPieces,
	snapshotText,
	syntaxTreeText,
	tokenText,
	unexplained,
	unlessOverflow,
	writeSyntaxTree
};
