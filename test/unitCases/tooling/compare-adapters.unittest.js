"use strict";

const { fixture } = require("../../helpers/fixture");

/** @import { Tool, PreparedCall } from "../../../tooling/compare-tools-harness" */
/** @import { KeptTree } from "../../../lib/util/SourceProcessor" */
/** @typedef {"css" | "html" | "js" | "xml" | "markdown"} Language */
/** @typedef {"script" | "module"} Goal */
/** @typedef {{ sourceType: Goal, ecmaVersion?: "latest" }} ParseOptions */
/** @typedef {{ source: string, toString: jest.Mock<string, [], void>, pretty: jest.Mock<string, [], void> }} StandInTree */
/** @typedef {(tree: StandInTree) => string} Serializer */
/** @typedef {{ language: Language, name: string, goal: Goal, wrapped: boolean }} AdapterCase */

/** @type {StandInTree | undefined} */
let lastTree;
/** @type {boolean} */
let wrappedExports = true;

/** @type {jest.Mock<StandInTree, [source: string, options?: ParseOptions | "text/xml"], void>} */
const read = jest.fn(
	/**
	 * @param {string} source parsed input
	 * @param {ParseOptions | "text/xml"=} _options parser options
	 * @returns {StandInTree} opaque tree retained by the adapter
	 */
	(source, _options) => {
		lastTree = {
			source,
			toString: jest.fn(() => source),
			pretty: jest.fn(() => source)
		};
		return lastTree;
	}
);
/** @type {jest.Mock<string, [tree: StandInTree, stringify?: Serializer], void>} */
const write = jest.fn(
	/**
	 * @param {StandInTree} tree prepared tree
	 * @param {Serializer=} _stringify serializer callback
	 * @returns {string} printed source
	 */
	(tree, _stringify) => tree.source
);
/** @type {jest.Mock<{ code: string }, [StandInTree], void>} */
const generate = jest.fn((/** @type {StandInTree} */ tree) => ({
	code: write(tree)
}));
/** @type {jest.Mock<StandInTree, [string, string, number, boolean, number], void>} */
const createSourceFile = jest.fn(
	/**
	 * @param {string} _file source filename
	 * @param {string} source parsed input
	 * @param {number} _target language target
	 * @param {boolean} _parents parent links
	 * @param {number} _kind script kind
	 * @returns {StandInTree} parsed tree
	 */
	(_file, source, _target, _parents, _kind) => read(source)
);
/** @type {jest.Mock<{ printFile: typeof write }, [{ removeComments: boolean }], void>} */
const createPrinter = jest.fn(
	(/** @type {{ removeComments: boolean }} */ _options) => ({
		printFile: write
	})
);

class DOMParser {
	/**
	 * @param {string} source XML input
	 * @param {"text/xml"} mime parser mode
	 * @returns {StandInTree} document
	 */
	parseFromString(source, mime) {
		return read(source, mime);
	}
}
class XMLSerializer {
	/**
	 * @param {StandInTree} tree document
	 * @returns {string} serialized document
	 */
	serializeToString(tree) {
		return write(tree);
	}
}

/**
 * @param {StandInTree} tree Stylis node
 * @returns {string} serialized node
 */
const stringify = (tree) => tree.source;

const PACKAGES = {
	postcss: { parse: read },
	"@adobe/css-tools": { parse: read, stringify: write },
	crass: { parse: read },
	"css-tree": { parse: read, generate: write },
	stylis: { compile: read, serialize: write, stringify },
	parse5: { parse: read, serialize: write },
	htmlparser2: { parseDocument: read },
	"dom-serializer": write,
	"node-html-parser": { parse: read },
	linkedom: {
		parseHTML: (/** @type {string} */ source) => ({ document: read(source) })
	},
	acorn: { parse: read },
	astring: { generate: write },
	escodegen: { generate: write },
	"@babel/parser": { parse: read },
	"@babel/generator": generate,
	typescript: {
		createSourceFile,
		createPrinter,
		ScriptTarget: { Latest: 99 },
		ScriptKind: { JS: 7 }
	},
	"@xmldom/xmldom": { DOMParser, XMLSerializer }
};

/**
 * @param {keyof typeof PACKAGES} name requested comparison package
 * @returns {typeof PACKAGES[keyof typeof PACKAGES] | { default: typeof write | typeof generate }} tested export shape
 */
const mockLoad = (name) => {
	if (wrappedExports && name === "dom-serializer") return { default: write };
	if (wrappedExports && name === "@babel/generator")
		return { default: generate };
	return PACKAGES[name];
};
/** @type {jest.Mock<Promise<void>, [Tool[]], void>} */
const mockMeasure = jest.fn((/** @type {Tool[]} */ _tools) =>
	Promise.resolve()
);

// Corpus packages live outside the unit CI job. These stand-ins check each
// adapter's API contract without a network install or root-version fallback.
jest.mock("../../../tooling/compare-tools-harness", () => ({
	...jest.requireActual("../../../tooling/compare-tools-harness"),
	loaderFor: () => mockLoad,
	measure: mockMeasure
}));

const PROGRAMS = {
	css: require("../../../tooling/compare-css-tools"),
	html: require("../../../tooling/compare-html-tools"),
	js: require("../../../tooling/compare-js-tools"),
	xml: require("../../../tooling/compare-xml-tools"),
	markdown: require("../../../tooling/compare-markdown-tools")
};
const SOURCES = {
	css: fixture(
		"css",
		"css-syntax-minify-token-boundary-safety-consumes-a-crlf-pair-as-one-escape"
	),
	html: fixture(
		"html",
		"builtin-embedded-renderer-what-it-loads-keeps-the-css-parser-out-of-an-html-or-2"
	),
	js: fixture("javascript", "one-pass-dead-zone-moved-read"),
	xml: fixture(
		"xml",
		"source-processor-node-path-edits-edits-a-template-s-content-and-an-xml-document"
	),
	markdown: fixture(
		"markdown",
		"atx-heading-paragraph-emphasis-and-fenced-code"
	)
};

/** @type {AdapterCase[]} */
const CASES = [];
for (const [language, names] of /** @type {[Language, string[]][]} */ ([
	["css", ["postcss", "@adobe/css-tools", "crass", "css-tree", "stylis"]],
	["html", ["parse5", "htmlparser2", "node-html-parser", "linkedom"]],
	["xml", ["@xmldom/xmldom (serialize)"]],
	["js", ["typescript"]]
])) {
	for (const name of names) {
		CASES.push({ language, name, goal: "script", wrapped: true });
	}
}
CASES.push({
	language: "html",
	name: "htmlparser2",
	goal: "script",
	wrapped: false
});
for (const goal of /** @type {Goal[]} */ (["script", "module"])) {
	for (const name of ["acorn+astring", "acorn+escodegen", "@babel/generator"]) {
		CASES.push({ language: "js", name, goal, wrapped: true });
	}
	CASES.push({
		language: "js",
		name: "@babel/generator",
		goal,
		wrapped: false
	});
}

/** @type {Map<string, Tool[]>} */
const registries = new Map();
/** @type {string | undefined} */
let previousGoal;

beforeAll(async () => {
	for (const [language, program] of Object.entries(PROGRAMS)) {
		await program.runMode("--measure");
		const call = mockMeasure.mock.calls.pop();
		if (!call) throw new Error("comparison did not dispatch to the worker");
		registries.set(language, call[0]);
	}
});

beforeEach(() => {
	jest.clearAllMocks();
	lastTree = undefined;
	previousGoal = process.env.COMPARE_JS_SOURCE_TYPE;
});
afterEach(() => {
	if (previousGoal === undefined) delete process.env.COMPARE_JS_SOURCE_TYPE;
	else process.env.COMPARE_JS_SOURCE_TYPE = previousGoal;
});

it.each(CASES)(
	"prints the prepared $language $name tree ($goal, wrapped=$wrapped)",
	async ({ language, name, goal, wrapped }) => {
		process.env.COMPARE_JS_SOURCE_TYPE = goal;
		wrappedExports = wrapped;
		const mode = name === "postcss" ? "copy" : "beautify";
		const tool = registries
			.get(language)
			?.find((tool) => tool.name === name && tool.stage === `print:${mode}`);
		if (!tool || !tool.prepare) throw new Error("missing prepared adapter");
		const source = SOURCES[language];
		const prepared = await tool.prepare(source);
		const tree = lastTree;
		if (!tree) throw new Error("prepare did not parse the source");
		expect(await prepared.run()).toBe(source);
		expect(await prepared.run()).toBe(source);
		expect(read).toHaveBeenCalledTimes(1);
		if (name === "crass") expect(tree.pretty).toHaveBeenCalledTimes(2);
		else if (["postcss", "node-html-parser", "linkedom"].includes(name)) {
			expect(tree.toString).toHaveBeenCalledTimes(2);
		} else {
			expect(write.mock.calls).toEqual(
				name === "stylis"
					? [
							[tree, stringify],
							[tree, stringify]
						]
					: [[tree], [tree]]
			);
		}
		expect(await tool.create()(source)).toBe(source);
		expect(read).toHaveBeenCalledTimes(2);
		/** @type {(string | ParseOptions)[]} */
		const args = [source];
		if (language === "js" && name !== "typescript") {
			args.push(
				name === "@babel/generator"
					? { sourceType: goal }
					: { sourceType: goal, ecmaVersion: "latest" }
			);
		} else if (language === "xml") args.push("text/xml");
		expect(read.mock.calls).toEqual([args, args]);
		if (name === "typescript") {
			expect(createSourceFile.mock.calls).toEqual([
				["input.js", source, 99, false, 7],
				["input.js", source, 99, false, 7]
			]);
			expect(createPrinter.mock.calls).toEqual([
				[{ removeComments: true }],
				[{ removeComments: true }]
			]);
		}
	}
);

it.each(
	/** @type {[Language, string][]} */ ([
		["css", "webpack"],
		["html", "webpack"],
		["xml", "webpack"],
		["js", "webpack"],
		["markdown", "webpack (CommonMark)"],
		["markdown", "webpack (GFM)"]
	])
)(
	"copies the prepared %s grammar without reparsing (%s)",
	async (language, name) => {
		const syntax =
			language === "xml" ? "html" : language === "js" ? "javascript" : language;
		/** @type {typeof import("../../../lib/css/syntax").parser | typeof import("../../../lib/html/syntax").parser | typeof import("../../../lib/javascript/syntax").parser | typeof import("../../../lib/markdown/syntax").parser} */
		const parser = require(`../../../lib/${syntax}/syntax`).parser;
		const tool = registries
			.get(language)
			?.find((tool) => tool.name === name && tool.stage === "print:copy");
		if (!tool || !tool.prepare)
			throw new Error("missing prepared copy adapter");
		const grammar = jest.spyOn(parser, "grammar");
		/** @type {PreparedCall | undefined} */
		let prepared;
		/** @type {jest.SpyInstance<void, [], KeptTree> | undefined} */
		let release;
		try {
			prepared = await tool.prepare(SOURCES[language]);
			expect(grammar).toHaveBeenCalledTimes(1);
			expect(grammar.mock.calls[0][0]).toBe(SOURCES[language]);
			expect(await prepared.run()).toBe(SOURCES[language]);
			expect(await prepared.run()).toBe(SOURCES[language]);
			expect(grammar).toHaveBeenCalledTimes(3);
			const tree = grammar.mock.calls[1][0];
			if (typeof tree === "string")
				throw new Error("copy parsed the source again");
			expect(grammar.mock.calls[2][0]).toBe(tree);
			release = jest.spyOn(tree, "release");
			expect(prepared.dispose).toEqual(expect.any(Function));
			const options =
				language === "html"
					? { scripting: true }
					: language === "xml"
						? { xml: true }
						: language === "js"
							? { sourceType: "script" }
							: language === "markdown"
								? { dialect: name.includes("GFM") ? "gfm" : "commonmark" }
								: {};
			for (const call of grammar.mock.calls)
				expect(call[3]).toMatchObject(options);
			expect(grammar.mock.calls.slice(1).map((call) => call[2])).toEqual([
				undefined,
				undefined
			]);
		} finally {
			if (prepared && prepared.dispose) prepared.dispose();
			grammar.mockRestore();
		}
		expect(release).toHaveBeenCalledTimes(1);
		if (release) release.mockRestore();
	}
);
