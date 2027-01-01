/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// Compare webpack's own JavaScript parser against the ecosystem's parsers, and
// the ecosystem's printers against each other, over real shipped bundles.

//   node tooling/compare-js-tools.js

// `parse` builds a tree; `print:*` prints a prepared tree; `beautify` and
// `minify` include parsing. All languages share their table columns.
// Every table reports best-of-3 wall/cpu ms and the worker's own peak RSS.

// The parse table also says whether a tree agrees with acorn's, which is what
// webpack's own parser is held to — a divergence there is a bug, not a style.

// `FIXTURE=`, `TOOL=` and `STAGE=` narrow the run to rows whose name contains
// what they name, so one cell is re-measured without the whole matrix.

// Each cell runs in a fresh worker (this script with `--measure <stage> <tool>`,
// the source on stdin), so cost is attributable to that one tool.

// The comparison packages are NOT webpack dependencies: they install into
// `node_modules/.cache/`, so nothing here reaches webpack's own tree.

const { fork, spawn } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { parse: acornParse } = require("acorn");
const {
	parser: { parseProgram }
} = require("../lib/javascript/syntax");
const ACORN_CORPUS = require("../test/fixtures/javascript/_shared/acorn-corpus.json");
const { estree: webpackParse } = require("../test/helpers/javascriptParse");
// Acorn's own suite, recorded case by case: what `harness/acorn-corpus.unittest.js`
// replays, read here for the ranges rather than for the trees.
const {
	JS_CUTS,
	JS_RESPELLINGS,
	PRESETS,
	behaviorDifference,
	goalFor,
	jsPurityDigest,
	jsSlices,
	jsSpans,
	legalNotices,
	meaningReports,
	minifyOnePass,
	parsesAsLatest,
	printerFor,
	runsModules,
	secondPassRelation,
	spansEitherGoal,
	sweepRespellings,
	tokenMeaning
} = require("../test/helpers/syntaxInvariants/javascript");
const {
	collectFiles,
	comparisonHeader,
	comparisonRow,
	comparisonTools,
	compress,
	cutsAt,
	distinctSources,
	filterFrom,
	findingGroups,
	idempotence,
	installPackages,
	kb,
	loaderFor,
	log,
	measure,
	measureInWorker,
	missingReport,
	noticeRelation,
	oneLine,
	purityRelation,
	sweepExitCode,
	sweepMode,
	thrownText,
	wantedExpectations,
	wantedRespelling,
	withPrintStages
} = require("./compare-tools-harness");

/** @import { Tool, Expected, PackageLoader } from "./compare-tools-harness.js" */
/** @import { Program as EstreeProgram, Node as EstreeNode } from "estree" */
/** @import { Options as AcornOptions, Comment as AcornComment, Program as AcornProgram, Node as AcornNode, SourceLocation as AcornLocation } from "acorn" */
/** @import { EstreeParseOptions } from "../test/helpers/javascriptParse.js" */
/** @import { Report, PuritySource } from "../test/helpers/syntaxInvariants/relations.js" */

const ROOT = path.resolve(__dirname, "..");
const CACHE_NAME = "js-tool-comparison";
const CACHE = path.join(ROOT, "node_modules/.cache", CACHE_NAME);
const MODULES = path.join(CACHE, "node_modules");

/**
 * What either parser holds at one path of a tree: a scalar, a regexp or bigint
 * literal's value, a list, or a node, keyed by name — or the whole program, as
 * webpack's parser or acorn hands it over, or any node, comment or location in it.
 * @typedef {string | number | boolean | null | undefined | bigint | RegExp | AstList | AstNode | EstreeNode | AcornNode | AcornComment | AcornLocation} AstValue
 */

/** @typedef {AstValue[]} AstList */

/** @typedef {{ [key: string]: AstValue }} AstNode */

/**
 * A node as the property-name walk reads it: whether it names a key or a member
 * by an identifier, and which. Any other field is walked as an `AstValue`.
 * @typedef {AstNode & { computed?: boolean, key?: { type: string, name: string }, property?: { type: string, name: string } }} NamedMember
 */

/** @typedef {"module" | "script"} Goal */

/**
 * The options a source is parsed under, as acorn reads them: the corpus records
 * each case's from acorn's own suite, a fixture names its goal.
 * @typedef {AcornOptions & EstreeParseOptions} ParseOptions
 */

/** @typedef {{ errors: { message: string }[] }} OxcAnswer */

/**
 * @typedef {object} Meriyah
 * @property {(code: string, options: { ranges: boolean, next: boolean }) => EstreeProgram} parseModule
 * @property {(code: string, options: { ranges: boolean, next: boolean }) => EstreeProgram} parseScript
 */

/**
 * @typedef {object} Esprima
 * @property {(code: string, options: { range: boolean }) => EstreeProgram} parseModule
 * @property {(code: string, options: { range: boolean }) => EstreeProgram} parseScript
 */

/**
 * @typedef {object} HermesParser
 * @property {(code: string, options: { babel: boolean, sourceType: Goal }) => EstreeProgram} parse
 */

/**
 * @typedef {object} Swc
 * @property {(code: string, options: { syntax: "ecmascript", target: string, isModule: boolean }) => { type: "Module" | "Script" }} parseSync
 * @property {(code: string, options: { minify: boolean, isModule: boolean, jsc: { target: string } }) => { code: string }} transformSync
 * @property {(code: string, options: { module: boolean }) => { code: string }} minifySync
 */

/**
 * @typedef {object} AstPrinter
 * @property {(node: AcornProgram) => string} generate
 */

/** @typedef {(ast: ReturnType<typeof import("@babel/parser").parse>) => { code: string }} BabelGenerate */

/** @typedef {BabelGenerate & { default?: BabelGenerate }} BabelGenerator */

/**
 * @typedef {object} Esbuild
 * @property {(code: string, options: { loader: "js", minify?: boolean }) => Promise<{ code: string }>} transform
 */

/**
 * @typedef {object} UglifyJs
 * @property {(code: string) => { code: string, error?: Error }} minify
 */

/**
 * @typedef {object} TdewolffMinify
 * @property {(mediaType: string, data: string) => string} minify
 */

/**
 * What each comparison package this script loads exports, by the name it loads.
 * @typedef {{
 * acorn: typeof import("acorn"),
 * espree: typeof import("espree"),
 * meriyah: Meriyah,
 * esprima: Esprima,
 * "hermes-parser": HermesParser,
 * "oxc-parser": typeof import("oxc-parser"),
 * "@babel/parser": typeof import("@babel/parser"),
 * "@swc/core": Swc,
 * typescript: typeof import("typescript6"),
 * astring: AstPrinter,
 * escodegen: AstPrinter,
 * "@babel/generator": BabelGenerator,
 * prettier: typeof import("prettier"),
 * esbuild: Esbuild,
 * terser: typeof import("terser"),
 * "uglify-js": UglifyJs,
 * "oxc-minify": typeof import("oxc-minify"),
 * "@tdewolff/minify": TdewolffMinify,
 * }} JsPackages
 */

/** @type {PackageLoader<JsPackages>} */
const load = loaderFor(CACHE);

// Which goal the fixture is parsed under. A worker is told through the
// environment, since it is handed the source and nothing else.
const SOURCE_TYPE_VARIABLE = "COMPARE_JS_SOURCE_TYPE";

/**
 * @returns {"module" | "script"} the goal the current fixture is parsed under
 */
const sourceType = () =>
	process.env[SOURCE_TYPE_VARIABLE] === "module" ? "module" : "script";

// Bundles as they ship: the ES5 ones every site still loads, the modern ones
// written in classes and modules, and two that dwarf both.

// A path here is what the package publishes, so a bump can move it: React 19
// dropped its UMD builds, and TypeScript 7 is the Go port and publishes no
// bundle to parse at all, which is why neither is named the way it once was.

// The minified rows matter on their own: that is the shape most of what a build
// reads from `node_modules` is in, and it is where a parser's hot loop lives.
/** @type {[string, string, "module" | "script"][]} */
const INSTALLED_FIXTURES = [
	["Preact 11 (ESM)", "preact/dist/preact.mjs", "module"],
	["jQuery 3", "jquery/dist/jquery.js", "script"],
	["jQuery 3 (minified)", "jquery/dist/jquery.min.js", "script"],
	["Moment 2", "moment/moment.js", "script"],
	["axios 1", "axios/dist/axios.js", "script"],
	["Lodash 4", "lodash/lodash.js", "script"],
	["Bootstrap 5", "bootstrap/dist/js/bootstrap.bundle.js", "script"],
	["Chart.js 4", "chart.js/dist/chart.umd.js", "script"],
	["D3 7", "d3/dist/d3.js", "script"],
	["RxJS 7", "rxjs/dist/bundles/rxjs.umd.js", "script"],
	["Immutable 5 (ESM)", "immutable/dist/immutable.es.js", "module"],
	[
		"React DOM 19 (dev)",
		"react-dom/cjs/react-dom-client.development.js",
		"script"
	],
	[
		"React DOM 19 (production)",
		"react-dom/cjs/react-dom-client.production.js",
		"script"
	],
	["core-js 3 (bundle)", "core-js-bundle/index.js", "script"],
	["Vue 3 (ESM)", "vue/dist/vue.esm-browser.js", "module"],
	["Vue 3 (production)", "vue/dist/vue.runtime.global.prod.js", "script"],
	["three (ESM)", "three/build/three.module.js", "module"],
	["pdf.js 6 (ESM)", "pdfjs-dist/build/pdf.mjs", "module"],
	["Swagger UI 5 (bundle)", "swagger-ui-dist/swagger-ui-bundle.js", "script"],
	["ECharts 6", "echarts/dist/echarts.js", "script"],
	["Babel 8 (standalone)", "@babel/standalone/babel.js", "script"]
];

/**
 * @returns {[string, string, "module" | "script"][]} `[label, file, goal]` for every fixture
 */
const fixtures = () =>
	INSTALLED_FIXTURES.map(([label, file, goal]) => [
		label,
		path.join(MODULES, file),
		goal
	]);

/**
 * oxc recovers instead of throwing: it answers with whatever tree or text it
 * managed and puts the diagnostics beside it, which a comparison reads as a
 * refusal rather than as a tool that disagreed.
 * @template {OxcAnswer} R
 * @param {R} result what oxc answered
 * @returns {R} the same answer, where it had no diagnostic
 */
const readOxcResult = (result) => {
	const [first] = result.errors || [];
	if (first !== undefined) throw new Error(first.message || String(first));
	return result;
};

// Each entry builds its callable on demand, so the measuring worker loads only
// the one tool it measures — anything else would land in that tool's peak RSS.
/** @type {Tool[]} */
const TOOLS = withPrintStages([
	{
		name: "webpack",
		stage: "copy",
		prepare: (source) => {
			const {
				SourceProcessor: CopyProcessor
			} = require("../lib/util/SourceProcessor");
			const {
				SourceProcessor,
				parser: { grammar, A }
			} = require("../lib/javascript/syntax");

			const options = { sourceType: sourceType() };
			const { tree } = new SourceProcessor().process(source, {
				...options,
				tree: true
			});
			/** @type {import("../lib/javascript/JavascriptSourceProcessor")} */
			const copier = new CopyProcessor(
				(_source, visitors, writer, options, path) =>
					grammar(tree, visitors, writer, options, path),
				undefined,
				undefined,
				A
			);
			return {
				run: () => copier.process(source, { ...options, mode: "copy" }).code,
				dispose: () => tree.release()
			};
		},
		create: () => {
			const { SourceProcessor } = require("../lib/javascript/syntax");

			const processor = new SourceProcessor();
			return (source) =>
				processor.process(source, { sourceType: sourceType(), mode: "copy" })
					.code;
		}
	},
	{
		name: "webpack printer (format only)",
		stage: "minify",
		prepare: (source) => {
			const { SourceProcessor } = require("../lib/javascript/syntax");

			const processor = new SourceProcessor();
			const options = {
				mode: /** @type {const} */ ("minify"),
				sourceType: sourceType()
			};
			const { tree } = processor.process(source, { ...options, tree: true });
			return {
				run: () => processor.process(tree, options).code,
				dispose: () => tree.release()
			};
		},
		create: () => {
			const { SourceProcessor } = require("../lib/javascript/syntax");

			const processor = new SourceProcessor();
			return (source) =>
				processor.process(source, {
					mode: /** @type {const} */ ("minify"),
					sourceType: sourceType()
				}).code;
		}
	},
	{
		name: "webpack printer (format only)",
		stage: "beautify",
		prepare: (source) => {
			const { SourceProcessor } = require("../lib/javascript/syntax");

			const processor = new SourceProcessor();
			const options = {
				mode: /** @type {const} */ ("beautify"),
				sourceType: sourceType()
			};
			const { tree } = processor.process(source, { ...options, tree: true });
			return {
				run: () => processor.process(tree, options).code,
				dispose: () => tree.release()
			};
		},
		create: () => {
			const { SourceProcessor } = require("../lib/javascript/syntax");

			const processor = new SourceProcessor();
			return (source) =>
				processor.process(source, {
					mode: /** @type {const} */ ("beautify"),
					sourceType: sourceType()
				}).code;
		}
	},
	{
		// What a build asks for: a syntax tree, whose objects are built only
		// where something reads one, which the eager rows below pay for up front.
		name: "webpack",
		stage: "parse",
		create: () => (code) => parseProgram(code, 0, { sourceType: sourceType() })
	},
	{
		name: "acorn",
		stage: "parse",
		create: () => {
			const acorn = load("acorn");
			return (code) =>
				acorn.parse(code, {
					sourceType: sourceType(),
					ecmaVersion: "latest",
					ranges: true,
					locations: false,
					allowHashBang: true
				});
		}
	},
	{
		name: "espree",
		stage: "parse",
		create: () => {
			const espree = load("espree");
			return (code) =>
				espree.parse(code, {
					sourceType: sourceType(),
					ecmaVersion: "latest",
					range: true
				});
		}
	},
	{
		name: "meriyah",
		stage: "parse",
		create: () => {
			const meriyah = load("meriyah");
			return (code) =>
				sourceType() === "module"
					? meriyah.parseModule(code, { ranges: true, next: true })
					: meriyah.parseScript(code, { ranges: true, next: true });
		}
	},
	{
		// Pinned to ES2017, so anything newer reads as a refusal rather than a
		// tree — which is the comparison result for a parser that stopped moving.
		name: "esprima",
		stage: "parse",
		create: () => {
			const esprima = load("esprima");
			return (code) =>
				sourceType() === "module"
					? esprima.parseModule(code, { range: true })
					: esprima.parseScript(code, { range: true });
		}
	},
	{
		name: "hermes-parser",
		stage: "parse",
		create: () => {
			const hermes = load("hermes-parser");
			return (code) =>
				hermes.parse(code, { babel: false, sourceType: sourceType() });
		}
	},
	{
		name: "oxc-parser",
		stage: "parse",
		create: () => {
			const oxc = load("oxc-parser");
			const file = sourceType() === "module" ? "input.mjs" : "input.js";
			// It keeps the parentheses as nodes of their own unless told not to,
			// which no other ESTree parser here does.
			return (code) =>
				readOxcResult(oxc.parseSync(file, code, { preserveParens: false }))
					.program;
		}
	},
	{
		name: "@babel/parser",
		stage: "parse",
		create: () => {
			const babel = load("@babel/parser");
			return (code) => babel.parse(code, { sourceType: sourceType() });
		}
	},
	{
		name: "@swc/core",
		stage: "parse",
		create: () => {
			const swc = load("@swc/core");
			return (code) =>
				swc.parseSync(code, {
					syntax: "ecmascript",
					target: "esnext",
					isModule: sourceType() === "module"
				});
		}
	},
	{
		name: "typescript",
		stage: "parse",
		create: () => {
			const ts = load("typescript");
			return (code) =>
				ts.createSourceFile(
					"input.js",
					code,
					ts.ScriptTarget.Latest,
					false,
					ts.ScriptKind.JS
				);
		}
	},
	{
		// astring and escodegen both print an ESTree tree, so the row that differs
		// is the printer rather than the parser feeding it.
		name: "acorn+astring",
		stage: "beautify",
		prepare: (source) => {
			const tree = load("acorn").parse(source, {
				sourceType: sourceType(),
				ecmaVersion: "latest"
			});
			const printer = load("astring");
			return { run: () => printer.generate(tree) };
		},
		create: () => {
			const acorn = load("acorn");
			const astring = load("astring");
			return (code) =>
				astring.generate(
					acorn.parse(code, {
						sourceType: sourceType(),
						ecmaVersion: "latest"
					})
				);
		}
	},
	{
		name: "acorn+escodegen",
		stage: "beautify",
		prepare: (source) => {
			const tree = load("acorn").parse(source, {
				sourceType: sourceType(),
				ecmaVersion: "latest"
			});
			const printer = load("escodegen");
			return { run: () => printer.generate(tree) };
		},
		create: () => {
			const acorn = load("acorn");
			const escodegen = load("escodegen");
			return (code) =>
				escodegen.generate(
					acorn.parse(code, {
						sourceType: sourceType(),
						ecmaVersion: "latest"
					})
				);
		}
	},
	{
		name: "@babel/generator",
		stage: "beautify",
		prepare: (source) => {
			const tree = load("@babel/parser").parse(source, {
				sourceType: sourceType()
			});
			const exported = load("@babel/generator");
			const generate = exported.default || exported;
			return { run: () => generate(tree).code };
		},
		create: () => {
			const babel = load("@babel/parser");
			const exported = load("@babel/generator");
			const generate = exported.default || exported;
			return (code) =>
				generate(babel.parse(code, { sourceType: sourceType() })).code;
		}
	},
	{
		name: "prettier",
		stage: "beautify",
		create: () => {
			const prettier = load("prettier");
			return (code) => prettier.format(code, { parser: "babel" });
		}
	},
	{
		// esbuild does the work in a service process of its own, so its cpu and
		// its memory are spent where neither this worker nor `VmHWM` sees them.
		name: "esbuild (service)",
		stage: "beautify",
		external: true,
		create: () => {
			const esbuild = load("esbuild");
			return async (code) =>
				(await esbuild.transform(code, { loader: "js" })).code;
		}
	},
	{
		name: "@swc/core",
		stage: "beautify",
		create: () => {
			const swc = load("@swc/core");
			return (code) =>
				swc.transformSync(code, {
					minify: false,
					isModule: sourceType() === "module",
					jsc: { target: "esnext" }
				}).code;
		}
	},
	{
		name: "typescript",
		stage: "beautify",
		prepare: (source) => {
			const ts = load("typescript");
			const tree = ts.createSourceFile(
				"input.js",
				source,
				ts.ScriptTarget.Latest,
				false,
				ts.ScriptKind.JS
			);
			const printer = ts.createPrinter({ removeComments: true });
			return { run: () => printer.printFile(tree) };
		},
		create: () => {
			const ts = load("typescript");
			const printer = ts.createPrinter({ removeComments: true });
			return (code) =>
				printer.printFile(
					ts.createSourceFile(
						"input.js",
						code,
						ts.ScriptTarget.Latest,
						false,
						ts.ScriptKind.JS
					)
				);
		}
	},
	{
		// webpack's own printing path: `jsMinify` with every transform off, so the
		// printer webpack owns is read against what it replaced, in one table.
		name: "webpack (format only)",
		stage: "beautify",
		create: () => {
			const jsMinify = require("../lib/javascript/js-minify");

			return async (code) =>
				(
					await jsMinify(
						{ "input.js": code },
						undefined,
						{
							as: sourceType() === "module" ? "module" : "script",
							compress: false,
							mangle: false,
							format: { beautify: true, comments: false }
						},
						false
					)
				).code;
		}
	},
	{
		// Terser told to neither compress nor mangle is a printer, and the row
		// weighs what its own output format costs against the others'.
		name: "terser (format only)",
		stage: "beautify",
		create: () => {
			const terser = load("terser");
			return async (code) =>
				(
					await terser.minify(code, {
						compress: false,
						mangle: false,
						module: sourceType() === "module",
						format: { beautify: true, comments: false }
					})
				).code;
		}
	},
	{
		// What a `futureDefaults` production build pays: webpack's own minify
		// function, compressing and mangling in its one pass.
		name: "webpack",
		stage: "minify",
		create: () => {
			const jsMinify = require("../lib/javascript/js-minify");

			return async (code) =>
				(
					await jsMinify(
						{ "input.js": code },
						undefined,
						{ as: sourceType() === "module" ? "module" : "script" },
						false
					)
				).code;
		}
	},
	{
		// The same printer without the minify function around it, so the row above
		// shows what that function's own plumbing costs.
		name: "webpack printer",
		stage: "minify",
		create: () => (code) =>
			minifyOnePass(code, { module: sourceType() === "module" }).code
	},
	{
		name: "terser",
		stage: "minify",
		create: () => {
			const terser = load("terser");
			return async (code) =>
				(await terser.minify(code, { module: sourceType() === "module" })).code;
		}
	},
	{
		// ES5 only, so a modern bundle reads as a refusal — which is why the
		// ecosystem moved off it.
		name: "uglify-js",
		stage: "minify",
		create: () => {
			const uglify = load("uglify-js");
			return (code) => {
				const result = uglify.minify(code);
				if (result.error) throw result.error;
				return result.code;
			};
		}
	},
	{
		name: "esbuild (service)",
		stage: "minify",
		external: true,
		create: () => {
			const esbuild = load("esbuild");
			return async (code) =>
				(await esbuild.transform(code, { loader: "js", minify: true })).code;
		}
	},
	{
		name: "@swc/core",
		stage: "minify",
		create: () => {
			const swc = load("@swc/core");
			return (code) =>
				swc.minifySync(code, { module: sourceType() === "module" }).code;
		}
	},
	{
		name: "oxc-minify",
		stage: "minify",
		create: () => {
			const oxc = load("oxc-minify");
			const file = sourceType() === "module" ? "input.mjs" : "input.js";
			return (code) => readOxcResult(oxc.minifySync(file, code)).code;
		}
	},
	{
		name: "tdewolff/minify",
		stage: "minify",
		create: () => {
			const { minify } = load("@tdewolff/minify");
			return (code) => minify("text/javascript", code);
		}
	}
]);

// The parsers that answer in ESTree, so their trees are comparable with
// acorn's. The rest speak a dialect of their own and are not held to it.
const ESTREE_PARSERS = new Set([
	"webpack",
	"espree",
	"meriyah",
	"esprima",
	"hermes-parser",
	"oxc-parser"
]);

// Positions, source text and per-parser bookkeeping: everything a tree carries
// that is not the tree.
const IGNORED_NODE_KEYS = new Set([
	"start",
	"end",
	"loc",
	"range",
	"raw",
	"parent",
	"comments",
	"tokens",
	"extra",
	"errors",
	"hashbang",
	"leadingComments",
	"trailingComments",
	"innerComments"
]);

/**
 * A value as the comparison reads it: a regexp or bigint literal is not JSON,
 * so it is compared by how it prints, tagged with its type.
 * @param {AstValue} value anything a node holds
 * @returns {string} how it compares
 */
const scalar = (value) =>
	value === null ? "null" : `${typeof value}:${String(value)}`;

/**
 * Where two trees first stop saying the same thing, or `undefined` where they
 * agree. Keys nothing structural depends on are skipped, so the answer is about
 * the parse rather than about how a parser numbers its offsets.
 * @param {AstValue} left the reference tree
 * @param {AstValue} right the tree under test
 * @param {string} at the path walked so far
 * @returns {string | undefined} the first divergence
 */
const keysDifference = (left, right, at) => {
	if (Array.isArray(left) || Array.isArray(right)) {
		if (!Array.isArray(left) || !Array.isArray(right)) {
			return `${at}: acorn ${Array.isArray(left) ? "list" : "value"}, tool ${
				Array.isArray(right) ? "list" : "value"
			}`;
		}
		if (left.length !== right.length) {
			return `${at}: acorn ${left.length} items, tool ${right.length}`;
		}
		for (let i = 0; i < left.length; i++) {
			const found = keysDifference(left[i], right[i], `${at}[${i}]`);
			if (found !== undefined) return found;
		}
		return undefined;
	}
	const leftIsNode = typeof left === "object" && left !== null;
	const rightIsNode = typeof right === "object" && right !== null;
	if (!leftIsNode || !rightIsNode) {
		if (leftIsNode !== rightIsNode || scalar(left) !== scalar(right)) {
			return `${at}: acorn ${scalar(left)}, tool ${scalar(right)}`;
		}
		return undefined;
	}
	// A regexp literal's value is an object too, keyed by nothing: it is read
	// as a node with no fields, as it always was.
	const leftNode = /** @type {AstNode} */ (left);
	const rightNode = /** @type {AstNode} */ (right);
	if (leftNode.type !== rightNode.type) {
		return `${at}: acorn ${leftNode.type}, tool ${rightNode.type}`;
	}
	// Only the keys the reference carries are compared: a parser attaching extra
	// bookkeeping of its own has not parsed anything differently.
	for (const key of Object.keys(leftNode)) {
		if (IGNORED_NODE_KEYS.has(key)) continue;
		if (typeof leftNode[key] === "function") continue;
		const found = keysDifference(
			leftNode[key],
			rightNode[key],
			at === "" ? key : `${at}.${key}`
		);
		if (found !== undefined) return found;
	}
	return undefined;
};

/**
 * @param {string} name a parse-stage tool
 * @returns {(source: string) => AstValue} its parse callable
 */
const parserNamed = (name) => {
	const tool = TOOLS.find(
		(entry) => entry.stage === "parse" && entry.name === name
	);
	if (tool === undefined) throw new Error(`unknown parse tool ${name}`);
	return /** @type {(source: string) => AstValue} */ (tool.create());
};

/**
 * Worker mode: parse the source with acorn and with one other parser, and
 * report where the two trees first disagree.
 * @returns {Promise<void>} resolves after the answer is written
 */
const compare = async () => {
	const [, , , name] = process.argv;
	/** @type {Buffer[]} */
	const chunks = [];
	for await (const chunk of process.stdin) chunks.push(chunk);
	const source = Buffer.concat(chunks).toString("utf8");
	let answer;
	try {
		const reference = parserNamed("acorn")(source);
		const tree = await parserNamed(name)(source);
		answer = { difference: keysDifference(reference, tree, "") };
	} catch (error) {
		answer = {
			error: String(
				error && /** @type {Error} */ (error).message
					? /** @type {Error} */ (error).message
					: error
			).split("\n", 1)[0]
		};
	}
	process.stdout.write(JSON.stringify(answer));
};

/**
 * Every property name the code reads or writes by name, as a real parse rather
 * than a text match: a minifier renaming these changes what the bundle talks to.
 * @param {typeof import("acorn")} acorn the acorn export
 * @param {string} code JavaScript source
 * @param {"module" | "script"} goal what to parse it as
 * @param {AcornComment[]=} comments receives every comment the parse reads
 * @returns {Set<string>} the property names it names
 */
const propertyNames = (acorn, code, goal, comments) => {
	/** @type {Set<string>} */
	const names = new Set();
	/**
	 * @param {AstValue} node any node
	 */
	const walk = (node) => {
		if (Array.isArray(node)) {
			for (const child of node) walk(child);
			return;
		}
		if (typeof node !== "object" || node === null) return;
		const member = /** @type {NamedMember} */ (node);
		if (member.computed === false) {
			if (member.key && member.key.type === "Identifier") {
				names.add(member.key.name);
			}
			if (member.property && member.property.type === "Identifier") {
				names.add(member.property.name);
			}
		}
		for (const key of Object.keys(member)) {
			if (key === "type" || IGNORED_NODE_KEYS.has(key)) continue;
			walk(member[key]);
		}
	};
	walk(
		acorn.parse(code, {
			sourceType: goal,
			ecmaVersion: "latest",
			allowHashBang: true,
			onComment: comments
		})
	);
	return names;
};

// What terser keeps by default, as a license asks a bundle to: a block comment
// opening `/*!`, or one naming `@license` or `@preserve`.
const LEGAL_COMMENT = /^\**!|@license|@preserve/;

/**
 * The legal notices among a program's comments, read off a real parse, so a
 * `/*!` inside a string, a template or a regular expression is not one.
 * @param {{ type: string, value: string }[]} comments what acorn read
 * @returns {string[]} the legal notices, each as its comment's text
 */
const legalNoticesOf = (comments) =>
	comments
		.filter(
			(comment) => comment.type === "Block" && LEGAL_COMMENT.test(comment.value)
		)
		.map((comment) => comment.value);

const wantedFixture = filterFrom("FIXTURE");
const wantedTool = filterFrom("TOOL");
const wantedStage = filterFrom("STAGE");

// --- Invariants -------------------------------------------------------------

// What a comparison cannot see: the parser agreeing with acorn about the tree
// while disagreeing with the source about where each node sat.

// `js` is where the test harness writes what a case built, and the three spec
// corpora are submodules whose own suites read them.
const SKIPPED_FIXTURE_DIRS = new Set([
	"js",
	"node_modules",
	"wpt",
	"test262-cases",
	"html5lib-tests",
	"css-parsing-tests"
]);

// --- Holding the parser to acorn --------------------------------------------

/**
 * A value as it reads in a difference report, kept short enough to scan.
 * @param {AstValue} value either parser's value at the differing path
 * @returns {string} how the value prints
 */
const show = (value) => {
	if (typeof value === "bigint") return `${value}n`;
	if (value instanceof RegExp) return String(value);
	if (typeof value === "object" && value !== null) {
		return Array.isArray(value)
			? `[${value.length} items]`
			: `{${Object.keys(value).sort().join(",")}}`;
	}
	return JSON.stringify(value) || String(value);
};

/**
 * @param {AstValue} ours what webpack's parser built
 * @param {AstValue} theirs what acorn built
 * @param {string} at the path to them
 * @returns {{ at: string, ours: string, acorn: string }} the difference, built only where there is one, as nearly every pair matches
 */
const differs = (ours, theirs, at) => ({
	at,
	ours: show(ours),
	acorn: show(theirs)
});

/**
 * The first place two parse trees disagree, or null when they match: every key,
 * positions included, unlike the comparison's agreement column. Key presence is
 * asked with `in`, since the lazy path serves `range` from a prototype getter.
 * @param {AstValue} ours what webpack's parser built
 * @param {AstValue} theirs what acorn built
 * @param {string} at the path walked so far
 * @returns {{ at: string, ours: string, acorn: string } | null} the difference
 */
const firstDifference = (ours, theirs, at) => {
	if (ours === theirs) return null;
	if (typeof ours !== typeof theirs) return differs(ours, theirs, at);
	if (typeof ours === "number") {
		return Number.isNaN(ours) && Number.isNaN(/** @type {number} */ (theirs))
			? null
			: differs(ours, theirs, at);
	}
	if (typeof ours === "bigint") {
		return String(ours) === String(theirs) ? null : differs(ours, theirs, at);
	}
	if (typeof ours !== "object" || ours === null || theirs === null) {
		return differs(ours, theirs, at);
	}
	if (ours instanceof RegExp || theirs instanceof RegExp) {
		return String(ours) === String(theirs) ? null : differs(ours, theirs, at);
	}
	if (Array.isArray(ours) !== Array.isArray(theirs)) {
		return differs(ours, theirs, at);
	}
	if (Array.isArray(ours)) {
		const other = /** @type {AstValue[]} */ (theirs);
		if (ours.length !== other.length) return differs(ours, theirs, at);
		for (let i = 0; i < ours.length; i++) {
			if (ours[i] === other[i]) continue;
			const difference = firstDifference(ours[i], other[i], "");
			if (difference) {
				return { ...difference, at: `${at}[${i}]${difference.at}` };
			}
		}
		return null;
	}
	const left = /** @type {{ [key: string]: AstValue }} */ (ours);
	const right = /** @type {{ [key: string]: AstValue }} */ (theirs);
	const ourKeys = Object.keys(left);
	const theirKeys = Object.keys(right);
	// Whichever side owns more keys covers the other: two same-sized key sets
	// that differ must each hold a key the other lacks.
	for (const key of ourKeys.length >= theirKeys.length ? ourKeys : theirKeys) {
		if (!(key in left)) {
			return { at: `${at}.${key}`, ours: "absent", acorn: show(right[key]) };
		}
		if (!(key in right)) {
			return { at: `${at}.${key}`, ours: show(left[key]), acorn: "absent" };
		}
		const mine = left[key];
		const their = right[key];
		if (mine === their) continue;
		const difference = firstDifference(mine, their, "");
		if (difference) {
			return { ...difference, at: `${at}.${key}${difference.at}` };
		}
	}
	return null;
};

/**
 * The first few differences, with a count when more were found.
 * @template T
 * @param {T[]} differences everything the run collected
 * @param {number=} limit how many to keep
 * @returns {(T | string)[]} what the assertion prints
 */
const reportable = (differences, limit = 10) =>
	differences.length > limit
		? [
				...differences.slice(0, limit),
				`…and ${differences.length - limit} more`
			]
		: differences;

/**
 * Where webpack's parser and acorn's read one source apart, under the options
 * a build parses with, or null where they agree or acorn refuses it.
 * @param {string} source a script or a module
 * @param {ParseOptions} options what to parse it as
 * @returns {Report[]} the difference, as a finding
 */
const acornDifference = (source, options) => {
	/** @type {AcornProgram} */
	let theirs;
	try {
		theirs = acornParse(source, options);
	} catch (_error) {
		// acorn's own defects are its suite's to answer for: what it refuses is
		// held by the test262 suites, not by this one.
		return [];
	}
	const difference = firstDifference(
		webpackParse(source, options),
		theirs,
		"Program"
	);
	if (difference === null) return [];
	return [
		{
			relation: "acorn",
			what: difference.at.replace(/\[\d+\]/g, "[]"),
			repro: `    ours ${oneLine(difference.ours, 60)}, acorn ${oneLine(
				difference.acorn,
				60
			)}`
		}
	];
};

/**
 * What a program cut short reads to: the tree acorn builds where acorn reads
 * it, and otherwise a `SyntaxError`, as acorn's own refusal is.
 * @param {string} source a program cut short
 * @param {ParseOptions} options what to parse it as
 * @returns {Report[]} the difference, as a finding
 */
const cutDifference = (source, options) => {
	try {
		acornParse(source, options);
	} catch (_error) {
		try {
			webpackParse(source, options);
		} catch (error) {
			if (error instanceof SyntaxError) return [];
			return [
				{
					relation: "acorn",
					what: `a cut program throws ${
						/** @type {Error} */ (error).name
					}, not a SyntaxError`,
					repro: `    …${oneLine(source.slice(-60), 60)}`
				}
			];
		}
		return [
			{
				relation: "acorn",
				what: "a cut program acorn rejects reads to a tree",
				repro: `    …${oneLine(source.slice(-60), 60)}`
			}
		];
	}
	try {
		return acornDifference(source, options);
	} catch (error) {
		return [
			{
				relation: "acorn",
				what: "a cut program acorn reads is refused",
				repro: `    …${oneLine(source.slice(-60), 60)}: ${thrownText(error)}`
			}
		];
	}
};

// Divergences already answered for, each with why it stands.
/** @type {Expected[]} */
const EXPECTED = [
	{
		relation: "respelling hex",
		contains: "0x",
		source: [
			"asm-js/asm.js",
			"test/fixtures/javascript/minify-unlabeled-loop-tail-guards/directive.js"
		],
		why: "asm.js reads a number's spelling, so the printer keeps it as written"
	},
	{
		relation: "acorn",
		contains: "acorn 1152921504606847000",
		source:
			"test/configCases/optimization/minify-javascript/minify-astral-names-and-big-literals/index.js",
		why: "acorn adds up a `0x`, `0o` or `0b` literal's digits, which rounds more than once past the safe integers"
	},
	{
		relation: "idempotence",
		contains: "return 3*(",
		source: "Swagger UI 5 (bundle)",
		presets: ["default"],
		why: "the known mangler bug below, where a second mangling pass ranks the names otherwise and renames them, nothing else moving"
	},
	{
		relation: "behavior",
		contains: "threw <TypeError>",
		source:
			"test/configCases/side-effects/evaluated-syntax-effects/throws-extends.js",
		presets: ["default"],
		why: "by default a class nobody reads is taken to extend a constructor, as swc and oxc take it; `pure_conversions: false` keeps it"
	},
	{
		relation: "behavior",
		contains: "threw <ReferenceError>",
		source: [
			"test/configCases/side-effects/evaluated-syntax-effects/throws-class-early.js",
			"test/configCases/side-effects/evaluated-syntax-effects/throws-own-key.js",
			"test/configCases/side-effects/evaluated-syntax-effects/throws-read-early.js",
			"test/configCases/side-effects/evaluated-syntax-effects/throws-typeof-early.js",
			"test/configCases/side-effects/evaluated-syntax-effects/throws-unnamed-class.js",
			"test/fixtures/javascript/one-pass-minify-of-unread-values-should-drop-a-class-whose-static-blocks-run-9/tdz.js"
		],
		presets: ["default"],
		why: "by default a read before its declaration runs is taken not to throw where nobody reads it, as swc and oxc take it; `pure_conversions: false` keeps it"
	},
	{
		relation: "second pass",
		contains: "",
		presets: ["default"],
		why: "known bug: the one pass leaves code a second compressing pass of its output still folds; each fixture it holds records its own case in its `expected.json`, which the corpus, holding hundreds, answers for as one"
	},
	{
		relation: "idempotence",
		contains: "rename-only",
		presets: ["default"],
		why: "known bug: the mangler ranks the characters it names from by how often the source holds them, counted before the one pass prints, so the code compressing rewrites or drops still counts: its output ranks them otherwise and a second pass renames (the `expected.json` of every fixture it renames, `hz-1` among them)"
	},
	...[
		[
			'import*as c from"./counter3"',
			"test/cases/parsing/harmony-destructuring-assignment/index.js"
		],
		[
			'ba:t}=await import("container/a")',
			"test/configCases/container/circular/index.js"
		],
		["a,x:b},b:[c,n]},...[x,f,i]){}", "acorn corpus: tests-harmony.js"],
		[
			'n from"./esm";import{box}from"./box";let{double:e}=n',
			"test/configCases/parsing/walk-syntax-tree/destructure.js"
		],
		[
			'as d}from"./self-cycle";var t=[]',
			"test/cases/parsing/harmony-modules/harmony-spec/self-cycle.js"
		],
		[
			'a as o,a}from"./module";import*as c',
			"test/cases/parsing/issues-early/issue-2522/index.js"
		],
		[
			'used as n}from"./module";export default',
			"test/configCases/optimization/depend-on-runtimes/a-or-b.js"
		],
		[
			'e=require("path"),r=JSON.parse(a.readFileSync(e.join',
			"test/configCases/ssr/manifest-shared-chunk/index.js"
		]
	].map(([contains, source]) => ({
		relation: "idempotence",
		contains,
		source,
		presets: ["default"],
		why: "the known mangler bug above, where a second pass renames a pattern's name to its key, which then prints as a shorthand"
	})),
	...[
		["n,EXPORT5 as e,EXPORT6 as f}", "inner-graph-cases/simple/module.js"],
		[
			'as e}from"./a";import t from"./c"',
			"test/cases/parsing/issues-later/issue-3769/module.js"
		]
	].map(([contains, source]) => ({
		relation: "idempotence",
		contains,
		source,
		presets: ["default"],
		why: "known mangler bug: names are handed out before the one pass drops code, so an import only dropped code reads keeps its alias, and a second mangling prints it by its own name"
	}))
];

const wantedPreset = filterFrom("PRESET");

const wantedRelation = filterFrom("RELATION");

// The inputs the unit tests read, one directory each: `javascript/invariants.spectest.js`
// holds every one of them to these relations, with its own known differences.
const UNIT_INPUT_RE = /^test\/fixtures\/javascript\/[^/]+\/index\.js$/;

// What the last sweep did not find, read by the report and by the gate.
/** @type {string[]} */
let _missingFixtures = [];

/**
 * What the invariants are swept over: every script the repo ships, acorn's own
 * corpus with the options each case names, and whatever bundles the comparison
 * installed — which are the shape most of what a build reads is in.
 * @returns {{ corpus: [string, string, ParseOptions | undefined][], missing: string[] }} `[label, source, options]` for each, and the fixtures not built
 */
const invariantFixtures = () => {
	/** @type {[string, string, ParseOptions | undefined][]} */
	const out = [];
	for (const file of collectFiles(
		path.join(ROOT, "test"),
		".js",
		SKIPPED_FIXTURE_DIRS
	)) {
		const label = path.relative(ROOT, file).replace(/\\/g, "/");
		if (UNIT_INPUT_RE.test(label)) continue;
		out.push([label, fs.readFileSync(file, "utf8"), undefined]);
	}
	// Every production in every edition, under the options acorn tests it with:
	// the corpus is recorded from acorn's own suite, so a range the parser gets
	// wrong in a construct no fixture writes is still reached.
	for (const one of ACORN_CORPUS.cases) {
		out.push([`acorn corpus: ${one.file}`, one.code, one.options]);
	}

	/** @type {string[]} */
	const missing = [];
	for (const [label, file, goal] of fixtures()) {
		if (fs.existsSync(file)) {
			out.push([
				label,
				fs.readFileSync(file, "utf8"),
				{ sourceType: goal, ecmaVersion: "latest", ranges: true }
			]);
		} else {
			missing.push(label);
		}
	}
	return { corpus: out, missing };
};

/**
 * One source of the sweep: its label, its text and, where its corpus names
 * them, the options it is parsed under.
 * @typedef {[string, string, ParseOptions | undefined]} SweptSource
 */

/** @typedef {(report: Report, preset: string, label: string) => void} AddFinding */

/**
 * What the prints counted, summed over the jobs they were split into, and how
 * many presets each source was printed under.
 * @typedef {{ read: number, ran: number, ranModules: number, presets: number }} PrintCounts
 */

/**
 * @param {readonly SweptSource[]} corpus the sources
 * @param {AddFinding} add receives each finding
 * @returns {string[]} what it read, for the log
 */
const sweepSpans = (corpus, add) => {
	/** @type {string[]} */
	const said = [];
	let refused = 0;
	for (const [label, source, options] of corpus) {
		let reports;
		if (options === undefined) {
			reports = spansEitherGoal(source);
		} else {
			try {
				reports = jsSpans(source, options);
			} catch (_error) {
				reports = null;
			}
		}
		// A fixture the parser refuses is one the suites are asserting it
		// refuses, so it is counted rather than reported: the number moving is
		// the signal.
		if (reports === null) {
			refused++;
			continue;
		}
		for (const report of reports) add(report, "parse", label);
	}
	said.push(
		`read ranges over ${
			corpus.length - refused
		} sources (${refused} the parser refuses) …`
	);
	return said;
};

/**
 * @param {readonly SweptSource[]} corpus the sources
 * @param {AddFinding} add receives each finding
 * @returns {string[]} what it read, for the log
 */
const sweepSlices = (corpus, add) => {
	/** @type {string[]} */
	const said = [];
	let read = 0;
	let skipped = 0;
	let capped = 0;
	let repeats = 0;
	for (const [label, source, options] of corpus) {
		const settled = options === undefined ? goalFor(source) : options;
		if (settled === null) continue;
		const answered = jsSlices(source, settled);
		if (answered === null) continue;
		read += answered.read;
		skipped += answered.skipped;
		capped += answered.capped;
		repeats += answered.repeats;
		for (const report of answered.reports) add(report, "parse", label);
	}
	said.push(
		`reparsed ${read} shapes on their own (${skipped} out of context, ${repeats} repeats, ${capped} past the budget) …`
	);
	return said;
};

/**
 * @param {readonly SweptSource[]} corpus the sources
 * @param {AddFinding} add receives each finding
 * @returns {string[]} what it read, for the log
 */
const sweepPurity = (corpus, add) => {
	/** @type {string[]} */
	const said = [];
	// Printed alone: a compress pass over every source twice costs four
	// minutes for state the printer, not the compressor, is asked to hold.
	const [, presetOptions] = /** @type {(typeof PRESETS)[number]} */ (
		PRESETS.find(([name]) => name === "format")
	);
	/** @type {PuritySource[]} */
	const sources = [];
	for (const [label, source, options] of corpus) {
		const settled = options === undefined ? goalFor(source) : options;
		if (settled === null) continue;
		const { minify } = printerFor(
			minifyOnePass,
			presetOptions,
			settled.sourceType === "module"
		);
		sources.push({
			what: label,
			digest: () => jsPurityDigest(source, settled, minify)
		});
	}
	const { reports, read } = purityRelation(sources);
	for (const report of reports) {
		add(report, "parse", report.repro.trim());
	}
	said.push(`read ${read} sources twice over …`);
	return said;
};

/**
 * What the parser is held to everywhere else, asked of every fixture: acorn's
 * own corpus is left out, as the parser's unit tests replay its trees.
 * @param {readonly SweptSource[]} corpus the sources
 * @param {AddFinding} add receives each finding
 * @returns {string[]} what it read, for the log
 */
const sweepAcorn = (corpus, add) => {
	/** @type {string[]} */
	const said = [];
	let read = 0;
	let cuts = 0;
	for (const [label, source, options] of corpus) {
		if (label.startsWith("acorn corpus: ")) continue;
		const settled = options === undefined ? goalFor(source) : options;
		if (settled === null) continue;
		read++;
		for (const report of acornDifference(source, settled)) {
			add(report, "parse", label);
		}
		for (const [where, cut] of cutsAt(source, JS_CUTS)) {
			cuts++;
			for (const report of cutDifference(cut, settled)) {
				add(report, "parse", `${label}, cut ${where}`);
			}
		}
	}
	said.push(`held ${read} trees to acorn's …`);
	said.push(`… and ${cuts} of them cut short inside a construct …`);
	return said;
};

/**
 * The printer's relations, which share a sweep: each needs the output, and
 * printing it once per question would multiply the run.
 * @param {readonly SweptSource[]} corpus the sources
 * @param {AddFinding} add receives each finding
 * @returns {PrintCounts} what it printed and ran
 */
const sweepPrints = (corpus, add) => {
	const wantsIdempotence = wantedRelation("idempotence");
	const wantsRespelling = JS_RESPELLINGS.some((respelling) =>
		wantedRespelling(respelling.name)
	);
	const wantsBehavior = wantedRelation("behavior");
	const wantsMeaning = wantedRelation("meaning");
	const wantsNotices = wantedRelation("notices");
	const wantsResidue = wantedRelation("residue");
	let ran = 0;
	let ranModules = 0;
	// Respelling asks the first preset, meaning the ones printing alone,
	// residue the compressing ones, the rest every one.
	const printing = PRESETS.filter(([name]) => wantedPreset(name)).filter(
		([name, presetOptions], i) =>
			wantsIdempotence ||
			wantsNotices ||
			wantsBehavior ||
			(wantsRespelling && i === 0) ||
			(wantsMeaning && presetOptions.compress === false) ||
			(wantsResidue && presetOptions.compress !== false)
	);
	let read = 0;
	for (const [label, source, options] of corpus) {
		const settled = options === undefined ? goalFor(source) : options;
		// Read as a build reads it, at the latest edition: a corpus case only
		// an older edition parses is the parser's to hold, not the printer's.
		if (
			settled === null ||
			!parsesAsLatest(source, settled.sourceType === "module")
		) {
			continue;
		}
		read++;
		const module = settled.sourceType === "module";
		/**
		 * @param {string} text a program
		 * @returns {string} what it says
		 */
		const says = (text) => tokenMeaning(text, module);
		for (const [preset, presetOptions] of printing) {
			const { minify, reprint } = printerFor(
				minifyOnePass,
				presetOptions,
				module
			);
			const { printed, reports } = wantsIdempotence
				? idempotence({ minify, reprint, source, says })
				: { printed: minify(source), reports: [] };
			for (const report of reports) add(report, preset, label);
			const alone = presetOptions.compress === false;
			if (printed !== null && wantsNotices) {
				for (const report of noticeRelation(
					legalNotices(module, !alone),
					source,
					printed
				)) {
					add(report, preset, label);
				}
			}
			if (printed !== null && wantsMeaning && alone) {
				for (const report of meaningReports(source, printed, settled)) {
					add(report, preset, label);
				}
			}
			// Compressed or renamed, a program may change what it observes by
			// contract, so only a self-contained one is held to what it does;
			// printed alone, nothing it does may.
			if (printed !== null && wantsBehavior) {
				const reports = behaviorDifference(source, printed, {
					module,
					compressed: !alone
				});
				if (reports !== null) {
					if (module) ranModules++;
					else ran++;
				}
				for (const report of reports || []) {
					add(report, preset, label);
				}
			}
			if (printed !== null && (wantsIdempotence || wantsResidue)) {
				for (const report of secondPassRelation(
					presetOptions,
					module
				)(printed)) {
					if (wantedRelation(report.relation)) {
						add(report, preset, label);
					}
				}
			}
			// Under the first preset only: whether a spelling decides the
			// output is the same question under every option set, and each
			// asking of it is a full minify of the whole program.
			if (printed === null || !wantsRespelling || preset !== printing[0][0]) {
				continue;
			}
			for (const report of sweepRespellings(minify, source, module, printed)) {
				add(report, preset, label);
			}
		}
	}
	return { read, ran, ranModules, presets: printing.length };
};

// Each reads the whole corpus: `slices` remembers shapes across sources, and
// `purity` reads every source between a source's two readings.
/** @type {Record<string, (corpus: readonly SweptSource[], add: AddFinding) => string[]>} */
const WHOLE_SWEEPS = {
	spans: sweepSpans,
	slices: sweepSlices,
	purity: sweepPurity,
	acorn: sweepAcorn
};

const PRINT_RELATIONS = [
	"idempotence",
	"behavior",
	"meaning",
	"notices",
	"residue"
];

/**
 * One piece of the sweep: a relation of `WHOLE_SWEEPS` over the whole corpus,
 * or `prints` over a few sources.
 * @typedef {{ relation: string, corpus: SweptSource[] }} SweepJob
 */

/** @typedef {{ findings: [Report, string, string][], said: string[], counts: PrintCounts | undefined }} SweepAnswer */

/**
 * @param {SweepJob} job a piece of the sweep
 * @returns {SweepAnswer} what it found and counted
 */
const runSweepJob = ({ relation, corpus }) => {
	/** @type {SweepAnswer} */
	const answer = { findings: [], said: [], counts: undefined };
	/** @type {AddFinding} */
	const add = (report, preset, label) => {
		answer.findings.push([report, preset, label]);
	};
	if (relation === "prints") answer.counts = sweepPrints(corpus, add);
	else answer.said = WHOLE_SWEEPS[relation](corpus, add);
	return answer;
};

// How much one job prints: a few seconds of work, so the processes end together.
const JOB_SOURCES = 150;
const JOB_LENGTH = 200000;

/**
 * @param {readonly SweptSource[]} corpus the sources
 * @returns {SweepJob[]} the jobs printing them, the longest sources first, as one started last keeps the others waiting
 */
const printJobs = (corpus) => {
	/** @type {SweepJob[]} */
	const jobs = [];
	let length = Infinity;
	for (const source of [...corpus].sort((a, b) => b[1].length - a[1].length)) {
		const last = jobs[jobs.length - 1];
		if (
			last === undefined ||
			length >= JOB_LENGTH ||
			last.corpus.length >= JOB_SOURCES
		) {
			jobs.push({ relation: "prints", corpus: [source] });
			length = source[1].length;
		} else {
			last.corpus.push(source);
			length += source[1].length;
		}
	}
	return jobs;
};

/**
 * Ignores the promises a swept script leaves rejected, such as an `import()`
 * with no loader, for the rest of the process, as one may settle after the
 * sweep: only what a script does before it returns is compared.
 * @returns {void}
 */
const ignoreRejections = () => {
	if (wantedRelation("behavior")) process.on("unhandledRejection", () => {});
};

/**
 * Runs the jobs, one process per core taking the next as it ends one; a sweep
 * of few sources, as `FIXTURE` narrows one to, runs here.
 * @param {SweepJob[]} jobs the jobs
 * @param {boolean} few whether they read few sources
 * @returns {Promise<SweepAnswer[]>} each job's answer, in their order
 */
const runSweepJobs = async (jobs, few) => {
	const processes = Math.min(os.cpus().length, jobs.length);
	if (few || processes < 2) {
		ignoreRejections();
		return jobs.map(runSweepJob);
	}
	/** @type {SweepAnswer[]} */
	const answers = [];
	let next = 0;
	await Promise.all(
		Array.from(
			{ length: processes },
			() =>
				/** @type {Promise<void>} */ (
					new Promise((resolve, reject) => {
						const child = fork(__filename, ["--sweep-jobs"], {
							// Named, as the filters are read off it: Jest's is a copy.
							env: process.env,
							serialization: "advanced"
						});
						// The other languages' sweeps, one process each, run beside these: the
						// last of them would end alone, with the other cores idle.
						os.setPriority(
							/** @type {number} */ (child.pid),
							// Never above its own, which only a privileged process may raise.
							Math.max(
								os.getPriority(),
								os.constants.priority.PRIORITY_BELOW_NORMAL
							)
						);
						let current = 0;
						const give = () => {
							current = next++;
							if (current < jobs.length) child.send(jobs[current]);
							else child.disconnect();
						};
						child.on("message", (answer) => {
							answers[current] = /** @type {SweepAnswer} */ (answer);
							give();
						});
						child.on("error", reject);
						child.on("exit", (code, signal) => {
							if (code === 0 && current >= jobs.length) {
								resolve();
							} else {
								reject(new Error(`a sweep process ended on ${signal || code}`));
							}
						});
						give();
					})
				)
		)
	);
	return answers;
};

/**
 * `--sweep-jobs`: answers each job `runSweepJobs` sends, until it disconnects.
 * @returns {Promise<void>} resolves once listening
 */
const answerSweepJobs = async () => {
	ignoreRejections();
	process.on("message", (job) => {
		/** @type {NonNullable<typeof process.send>} */
		(process.send)(runSweepJob(/** @type {SweepJob} */ (job)));
	});
};

/**
 * Sweep mode: hold the parser and the printer to their own invariants and
 * report what they break. Nothing is installed and nothing is compared to, so
 * this is the cheap half of the script and the one a check can be gated on.
 * @param {(text: string) => void} write receives the report
 * @returns {Promise<number>} how many distinct findings it named
 */
const invariants = async (write) => {
	const built = invariantFixtures();
	// Filtered the same way the corpus is: a run narrowed to one fixture is not
	// short of the ones it was never going to read, and the gate answers for the
	// sweep that happened.
	_missingFixtures = built.missing.filter((label) => wantedFixture(label));
	const corpus = distinctSources(
		built.corpus.filter(([label]) => wantedFixture(label))
	);
	const presets = PRESETS.filter(([name]) => wantedPreset(name));
	// Filtered like the corpus is: an expectation for a relation, fixture or
	// preset this run was never going to reach matched nothing because nothing
	// asked it to, which is not the divergence having gone away.
	const groups = findingGroups(
		wantedExpectations(
			EXPECTED,
			corpus.map(([label]) => label),
			presets.map(([name]) => name)
		)
	);
	const jobs = Object.keys(WHOLE_SWEEPS)
		.filter((relation) => wantedRelation(relation))
		.map((relation) => ({ relation, corpus }));
	const prints =
		PRINT_RELATIONS.some((relation) => wantedRelation(relation)) ||
		JS_RESPELLINGS.some((respelling) => wantedRespelling(respelling.name));
	if (prints) jobs.push(...printJobs(corpus));
	const answers = await runSweepJobs(jobs, corpus.length <= JOB_SOURCES);
	// Taken in the corpus's order, so a report reads the same however it was split.
	const order = new Map(corpus.map(([label], index) => [label, index]));
	/** @type {SweepAnswer["findings"]} */
	const printed = [];
	const total = { read: 0, ran: 0, ranModules: 0, presets: 0 };
	for (const { findings, said, counts } of answers) {
		for (const line of said) log(line);
		if (counts === undefined) {
			for (const finding of findings) groups.add(...finding);
			continue;
		}
		printed.push(...findings);
		total.read += counts.read;
		total.ran += counts.ran;
		total.ranModules += counts.ranModules;
		// Alike in every job: the filters choose the presets.
		total.presets = counts.presets;
	}
	printed.sort(
		(a, b) =>
			/** @type {number} */ (order.get(a[2])) -
			/** @type {number} */ (order.get(b[2]))
	);
	for (const finding of printed) groups.add(...finding);
	if (prints) {
		log(`printed ${total.read} sources under ${total.presets} presets …`);
		if (wantedRelation("behavior")) {
			log(
				`ran ${total.ran} printed scripts and ${total.ranModules} printed modules against their sources …`
			);
			if (!runsModules()) {
				log(
					"… and no module: start Node.js with --experimental-vm-modules to run them"
				);
			}
		}
	}
	return groups.write(write);
};

/**
 * The sweep as a section of the comparison's own report, so a run that asks
 * what the parser costs is told what it owes as well.
 * @returns {Promise<number>} how many distinct findings it named
 */
const reportInvariants = async () => {
	process.stdout.write(
		"\ninvariants — what the parser owes its source and the printer its output\n"
	);
	const found = await invariants((text) => process.stdout.write(text));
	process.stdout.write(missingReport(_missingFixtures));
	process.stdout.write(`\n${found} finding${found === 1 ? "" : "s"}\n`);
	return found;
};

// `precompile-schemas.js` in check mode, with `webpack` resolved to this
// checkout: schema-utils minifies through `require("webpack")`, which a linked
// or symlinked install would otherwise answer with another checkout's printer.
const PRECOMPILE_HERE = `const Module = require("module");
const resolve = Module._resolveFilename;
Module._resolveFilename = function (request, ...rest) {
	return resolve.call(this, request === "webpack" ? ${JSON.stringify(
		path.join(__dirname, "..")
	)} : request, ...rest);
};
require(${JSON.stringify(path.join(__dirname, "precompile-schemas.js"))});`;

/**
 * Which generated files webpack's own JavaScript minifier writes and the
 * printer as it stands would write differently: the schema checks, which only
 * `lint:special` would otherwise catch.
 * @returns {Promise<string[]>} each stale file, relative to the repository
 */
const staleMinifiedFiles = () =>
	new Promise((resolve, reject) => {
		const root = path.join(__dirname, "..");
		const child = spawn(process.execPath, ["-e", PRECOMPILE_HERE], {
			cwd: root,
			stdio: ["ignore", "ignore", "pipe"]
		});
		let said = "";
		child.stderr.setEncoding("utf8");
		child.stderr.on("data", (chunk) => {
			said += chunk;
		});
		child.on("error", reject);
		child.on("close", (code) => {
			/** @type {string[]} */
			const stale = [];
			const pattern = /^(.+) need to be updated$/gm;
			for (let match = pattern.exec(said); match; match = pattern.exec(said)) {
				stale.push(path.relative(root, match[1]));
			}
			if (code !== 0 && stale.length === 0) {
				reject(new Error(`precompile-schemas.js failed:\n${said}`));
			} else {
				resolve(stale);
			}
		});
	});

/**
 * `--invariants`: the relations alone, which need no install, and whether the
 * files the minifier generates are current, checked meanwhile.
 * @returns {Promise<void>} resolves once the exit code is set
 */
const reportInvariantsOnly = async () => {
	const checking = staleMinifiedFiles();
	const found = await reportInvariants();
	const stale = await checking;
	process.exitCode = sweepExitCode(found, _missingFixtures, process.argv);
	if (stale.length === 0) {
		process.stdout.write("\ngenerated files the minifier writes are current\n");
		return;
	}
	process.stdout.write(
		`\n${stale.length} generated file${
			stale.length === 1 ? "" : "s"
		} the minifier writes ${
			stale.length === 1 ? "is" : "are"
		} stale; run \`yarn fix:special\`:\n${stale
			.map((file) => `  ${file}\n`)
			.join("")}`
	);
	process.exitCode = 1;
};

const main = async () => {
	// Before the install: the relations are webpack's own, so they answer
	// whether or not there is anything to compare against yet.
	await reportInvariants();
	await installPackages(CACHE_NAME);
	const acorn = load("acorn");
	for (const [label, file, goal] of fixtures()) {
		if (!wantedFixture(label)) continue;

		const code = await fs.promises.readFile(file, "utf8");
		process.env[SOURCE_TYPE_VARIABLE] = goal;
		/** @type {AcornComment[]} */
		const comments = [];
		const before = propertyNames(acorn, code, goal, comments);
		const notices = legalNoticesOf(comments);
		const input = await compress(Buffer.from(code));
		process.stdout.write(
			`\n${label} — ${kb(input.raw)} (${kb(input.gzip)} gzip, ${kb(
				input.brotli
			)} brotli, ${kb(input.zstd)} zstd), ${goal}, ${
				before.size
			} property names\n`
		);
		const tools = comparisonTools(
			TOOLS.filter((tool) => wantedStage(tool.stage) && wantedTool(tool.name))
		);
		if (tools.length === 0) continue;
		process.stdout.write(comparisonHeader("acorn"));
		for (const tool of tools) {
			const stage = tool.stage;
			const result = await measureInWorker(__filename, stage, tool.name, code);
			if ("error" in result) {
				process.stdout.write(await comparisonRow(tool, result));
				continue;
			}
			if (stage === "parse") {
				process.stdout.write(
					await comparisonRow(tool, result, await agreement(tool.name, code))
				);
				continue;
			}
			const printed = /** @type {string} */ (result.code);
			process.stdout.write(
				await comparisonRow(
					tool,
					result,
					roundTrip(acorn, before, notices, printed, goal)
				)
			);
		}
	}
};

/**
 * What the parse table's last column says: acorn is the reference, an ESTree
 * parser is held to it, and anything else answers in a tree of its own.
 * @param {string} name the parser
 * @param {string} code the fixture
 * @returns {Promise<string>} the cell
 */
const agreement = async (name, code) => {
	if (name === "acorn") return "reference";
	if (!ESTREE_PARSERS.has(name)) return "own dialect";
	const answer = await compareInWorker(name, code);
	if ("error" in answer) return `could not compare: ${answer.error}`;
	if (answer.difference === undefined) return "yes";
	const said = answer.difference;
	return `no — ${said.length > 120 ? `${said.slice(0, 119)}…` : said}`;
};

/**
 * @param {string} name the parser to hold against acorn
 * @param {string} input the source
 * @returns {Promise<{ difference: string | undefined } | { error: string }>} where they first differ
 */
const compareInWorker = (name, input) =>
	new Promise((resolve, reject) => {
		const child = spawn(process.execPath, [__filename, "--compare", name], {
			stdio: ["pipe", "pipe", "inherit"],
			env: process.env
		});
		/** @type {Buffer[]} */
		const chunks = [];
		child.stdout.on("data", (chunk) => chunks.push(chunk));
		child.on("error", reject);
		child.on("close", (code) => {
			const output = Buffer.concat(chunks).toString("utf8");
			if (code !== 0) {
				resolve({ error: `comparing ${name} exited with ${code}` });
				return;
			}
			try {
				resolve(JSON.parse(output));
			} catch (_error) {
				resolve({ error: `comparing ${name} wrote ${output.slice(0, 80)}` });
			}
		});
		child.stdin.end(input);
	});

/**
 * What a printing table's last column says: whether the output parses back, and
 * whether it still names every property and keeps every legal notice the input did.
 * @param {typeof import("acorn")} acorn the acorn export
 * @param {Set<string>} before the input's property names
 * @param {string[]} notices the legal notices the input carries
 * @param {string} printed what the tool wrote
 * @param {"module" | "script"} goal what to parse it as
 * @returns {string} the cell
 */
const roundTrip = (acorn, before, notices, printed, goal) => {
	/** @type {Set<string>} */
	let after;
	/** @type {AcornComment[]} */
	const comments = [];
	try {
		after = propertyNames(acorn, printed, goal, comments);
	} catch (error) {
		return `will not parse back: ${
			// eslint-disable-next-line unicorn/no-useless-coercion -- a thrown value need not be an Error
			String(/** @type {Error} */ (error).message).split("\n", 1)[0]
		}`;
	}
	const lost = [...before].filter((name) => !after.has(name));
	// Matched notice by notice: one changed, or another written twice in
	// its place, is one dropped as surely as a missing one.
	/** @type {Map<string, number>} */
	const kept = new Map();
	for (const notice of legalNoticesOf(comments)) {
		kept.set(notice, (kept.get(notice) || 0) + 1);
	}
	let dropped = 0;
	for (const notice of notices) {
		const count = kept.get(notice) || 0;
		if (count === 0) dropped++;
		else kept.set(notice, count - 1);
	}
	/** @type {string[]} */
	const parts = [];
	if (lost.length > 0) {
		parts.push(`${lost.length} names! e.g. ${lost.slice(0, 3).join(", ")}`);
	}
	if (dropped > 0) {
		parts.push(`${dropped} legal notice${dropped === 1 ? "" : "s"}!`);
	}
	return parts.length === 0 ? "-" : parts.join(", ");
};

// A lookup rather than a chain of ternaries: each entry point is bound where
// it is named, so reading the dispatch is reading the whole table. `--setup`
// installs the corpus and stops, without paying for the comparison.
const RUNNERS = new Map(
	/** @type {[string, () => Promise<void | string>][]} */ ([
		["--measure", measure.bind(null, TOOLS)],
		["--compare", compare],
		["--setup", installPackages.bind(null, CACHE_NAME)],
		["--invariants", reportInvariantsOnly],
		["--sweep-jobs", answerSweepJobs]
	])
);

/**
 * Runs the entry point the mode names, defaulting to the whole comparison.
 * @param {string=} mode which entry point to run
 * @returns {Promise<void | string>} what that entry point resolves to: the cache directory for `--setup`, nothing otherwise
 */
const runMode = (mode = "") => (RUNNERS.get(mode) || main)();

// Only as the entry point, the way the CSS and HTML scripts guard: requiring
// this file otherwise starts the whole comparison, so nothing could read the
// dispatch above without paying ten minutes for it.
const started =
	require.main === module
		? runMode(sweepMode(process.argv))
		: Promise.resolve();

started.catch((error) => {
	log(String(error && error.stack ? error.stack : error));
	process.exitCode = 1;
});

module.exports = {
	JS_CUTS,
	PRESETS,
	behaviorDifference,
	cutDifference,
	firstDifference,
	goalFor,
	jsPurityDigest,
	jsSlices,
	minifyOnePass,
	parsesAsLatest,
	printerFor,
	reportable,
	roundTrip,
	runMode,
	runSweepJobs,
	show,
	spansEitherGoal,
	sweepRespellings,
	tokenMeaning
};
