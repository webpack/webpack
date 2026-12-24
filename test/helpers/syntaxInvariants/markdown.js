/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { markdown } = require("webpack");

const { SourceProcessor, parser } = markdown.syntax;

const {
	mdastDigest,
	mdastFirstDiff,
	toMdast,
	toMdastNode
} = require("../markdownMdast");
const { lifecycleRelation } = require("./lifecycle");
const { markdownReadings } = require("./markdownReadings");
const {
	cutsAt,
	hasher,
	oneLine,
	pathSpanWalk,
	sliceRelation,
	spans,
	thrownText
} = require("./relations");

/** @import { MarkdownParseOptions, MarkdownPath } from "../../../lib/markdown/syntax-parser.js" */
/** @import { Report } from "./relations.js" */
/** @typedef {MarkdownParseOptions & { mode?: "minify" | "beautify" | "copy" }} PresetOptions */

const { A, Flag, NodeType, Part, checkedOf, parseMarkdown } = parser;
// Generated public enum namespaces need concrete value types for enumeration.
const PARTS = Object.entries(
	/** @type {Record<string, (typeof Part)[keyof typeof Part]>} */ (Part)
);
const FLAGS = Object.entries(
	/** @type {Record<string, (typeof Flag)[keyof typeof Flag]>} */ (Flag)
);
/** @type {Record<number, string>} */
const NODE_TYPE_NAMES = {};
for (const [name, type] of Object.entries(
	/** @type {Record<string, (typeof NodeType)[keyof typeof NodeType]>} */ (
		NodeType
	)
)) {
	NODE_TYPE_NAMES[type] = name;
}

// Markdown's minify mode currently uses the same printer as beautify.
/** @type {[string, PresetOptions][]} */
const PRESETS = [
	["minify", { mode: "minify" }],
	["beautify", { mode: "beautify" }],
	["copy", { mode: "copy" }]
];

/**
 * @param {PresetOptions} options the dialect, frontmatter and print mode
 * @returns {(source: string) => string} the printer under those options
 */
const printerFor = (options) => {
	const { mode = "minify", ...given } = options;
	if (mode === "copy") {
		return (source) =>
			new SourceProcessor().process(source, { ...given, mode }).code;
	}
	return (source) =>
		new SourceProcessor().process(source, { ...given, mode }).code;
};

/**
 * @param {string} source a Markdown document
 * @param {MarkdownParseOptions=} options its dialect and frontmatter
 * @returns {string} its semantic tree without formatting choices
 */
const markdownMeaning = (source, options = {}) =>
	mdastDigest(toMdast(source, options));

/**
 * @param {string} source the original document
 * @param {string} printed its printed form
 * @param {MarkdownParseOptions=} options its dialect and frontmatter
 * @returns {Report[]} where their semantic trees differ
 */
const meaningReports = (source, printed, options = {}) => {
	const difference = mdastFirstDiff(
		toMdast(source, options),
		toMdast(printed, options)
	);
	return difference === null
		? []
		: [
				{
					relation: "meaning",
					what: "printed Markdown changes its semantic tree",
					repro: difference
				}
			];
};

/**
 * @param {MarkdownPath} path the current node
 * @returns {[string, number, number][]} its named source ranges
 */
const innerRanges = (path) => {
	/** @type {[string, number, number][]} */
	const ranges = [];
	for (const [name, part] of PARTS) {
		const range = path.rangeOf(part);
		if (range !== null) ranges.push([name, range[0], range[1]]);
	}
	return ranges;
};

/**
 * @param {string} source the document
 * @param {MarkdownParseOptions=} options its dialect and frontmatter
 * @returns {Report[]} what its node and part ranges break
 */
const markdownSpans = (source, options = {}) =>
	spans({
		length: source.length,
		contains: true,
		siblings: true,
		walk: pathSpanWalk({
			length: source.length,
			run: (enter, exit) => {
				/** @type {Record<number, { enter: typeof enter, exit: typeof exit }>} */
				const visitors = {};
				for (const type of Object.values(
					/** @type {Record<string, (typeof NodeType)[keyof typeof NodeType]>} */ (
						NodeType
					)
				)) {
					visitors[type] = { enter, exit };
				}
				new SourceProcessor().use(visitors).process(source, options);
			},
			name: (path) => NODE_TYPE_NAMES[path.type()],
			start: (path) => path.start(),
			end: (path) => path.end(),
			inner: innerRanges
		})
	});

/**
 * Whether every reference in a block has its definition inside that block.
 * @param {number} node the block in the current tree
 * @returns {boolean} whether the block needs no external definitions
 */
const selfContained = (node) => {
	/** @type {Set<string>} */
	const definitions = new Set();
	/** @type {Set<string>} */
	const footnotes = new Set();
	/** @type {[string, boolean][]} */
	const references = [];
	const pending = [node];
	while (pending.length !== 0) {
		const current = /** @type {number} */ (pending.pop());
		const type = A.type(current);
		if (type === NodeType.Definition) {
			definitions.add(A.name(current));
		} else if (type === NodeType.FootnoteDefinition) {
			footnotes.add(A.name(current));
		} else if (
			type === NodeType.LinkReference ||
			type === NodeType.ImageReference
		) {
			references.push([A.name(current), false]);
		} else if (type === NodeType.FootnoteReference) {
			references.push([A.name(current), true]);
		}
		for (let i = 0; i < A.childCount(current); i++) {
			pending.push(A.child(i, current));
		}
	}
	return references.every(([name, footnote]) =>
		(footnote ? footnotes : definitions).has(name)
	);
};

/**
 * Reparse top-level blocks, whose disjoint ranges bound the total work.
 * Nested inline and container slices need context no document parse supplies.
 * @param {string} source the document
 * @param {MarkdownParseOptions=} options its dialect and frontmatter
 * @returns {{ reports: Report[], read: number, skipped: number }} the blocks' answers
 */
const markdownSlices = (source, options = {}) => {
	const root = parseMarkdown(source, 0, options);
	/** @type {import("./relations").SliceCandidate[]} */
	const candidates = [];
	let skipped = 0;
	for (let i = 0; i < A.childCount(root); i++) {
		const node = A.child(i, root);
		if (!selfContained(node)) {
			skipped++;
			continue;
		}
		const type = A.type(node);
		const text = source.slice(A.start(node), A.end(node));
		candidates.push({
			what: NODE_TYPE_NAMES[type],
			said: mdastDigest(toMdastNode(node)),
			reparse: () => {
				const document = parseMarkdown(text, 0, options);
				if (A.childCount(document) !== 1) return null;
				const child = A.child(0, document);
				return A.type(child) === type &&
					A.start(child) === 0 &&
					A.end(child) === text.length
					? mdastDigest(toMdastNode(child))
					: null;
			}
		});
	}
	const answer = sliceRelation(candidates);
	return { ...answer, skipped: answer.skipped + skipped };
};

/**
 * @param {string} source the document
 * @param {MarkdownParseOptions=} options its dialect and frontmatter
 * @returns {string} its ranges, derived values and printed output
 */
const markdownPurityDigest = (source, options = {}) => {
	const digest = hasher();
	/**
	 * @param {MarkdownPath} path the current node
	 * @returns {void}
	 */
	const read = (path) =>
		digest.update(
			JSON.stringify([
				path.type(),
				path.range(),
				path.name(),
				path.value(),
				checkedOf(path.node),
				FLAGS.map(([name, flag]) => [name, path.flag(flag)]),
				PARTS.map(([name, part]) => [
					name,
					path.rangeOf(part),
					path.textOf(part)
				])
			])
		);
	/** @type {Record<number, { enter: () => void, exit: typeof read }>} */
	const visitors = {};
	for (const type of Object.values(
		/** @type {Record<string, (typeof NodeType)[keyof typeof NodeType]>} */ (
			NodeType
		)
	)) {
		visitors[type] = { enter: () => {}, exit: read };
	}
	new SourceProcessor().use(visitors).process(source, options);
	digest.update(printerFor({ ...options, mode: "beautify" })(source));
	return digest.hex();
};

/**
 * Respelling parsed thematic breaks avoids changing list, escape or emphasis styles.
 * @param {(source: string) => string} print the preset under test
 * @param {string} source the document
 * @param {string} printed its output
 * @param {MarkdownParseOptions=} options its dialect and frontmatter
 * @returns {Report[]} what a semantically equal thematic-break spelling moves
 */
const sweepRespellings = (print, source, printed, options = {}) => {
	/** @type {[number, number][]} */
	const sites = [];
	new SourceProcessor()
		.use({
			[NodeType.ThematicBreak]: (path) => {
				sites.push(path.range());
			}
		})
		.process(source, options);
	if (sites.length === 0) return [];
	let mutated = "";
	let at = 0;
	for (const [start, end] of sites) {
		const text = source.slice(start, end);
		mutated +=
			source.slice(at, start) +
			text.replace(/[-_*]/g, text.includes("*") ? "_" : "*");
		at = end;
	}
	mutated += source.slice(at);
	if (markdownMeaning(mutated, options) !== markdownMeaning(source, options)) {
		return [];
	}
	try {
		const again = print(mutated);
		return again === printed
			? []
			: [
					{
						relation: "respelling thematic-break",
						what: "equivalent markers change the print",
						repro: `    ${oneLine(source, 80)}\n      -> ${oneLine(again, 80)}`
					}
				];
	} catch (error) {
		return [
			{
				relation: "respelling thematic-break",
				what: "threw",
				repro: `    ${thrownText(error)}`
			}
		];
	}
};

/** @type {[string, RegExp][]} */
const MARKDOWN_CUTS = [
	["in a code fence", /(?:^|\n)[ \t]{0,3}(?:`{3,}|~{3,})[^\r\n]*/g],
	["in inline code", /`+[^`\r\n]/g],
	["in emphasis", /[*_~]{1,3}[^*_~\r\n]/g],
	["in a link label", /!?\[[^\]\r\n]/g],
	["in a link destination", /\]\([^\s)]/g],
	["in a character reference", /&(?:#x?[0-9a-f]|[a-z])/gi],
	["in HTML", /<[a-z!/][^>\r\n]?/gi],
	["after a backslash", /\\/g]
];

/** @type {import("./lifecycle").LifecycleSyntax} */
const LIFECYCLE = {
	create: () => {
		const processor = new SourceProcessor();
		return {
			use: (types, visitor) => {
				processor.use(types, visitor);
			},
			process: (input, options) =>
				processor.process(/** @type {string} */ (input), options)
		};
	},
	direct: {
		always: true,
		enums: parser,
		parse: (input) => parser.parseMarkdown(input),
		take: parser.takeParsedTree,
		read: (tree) => {
			parser.readParsedTree(
				/** @type {NonNullable<ReturnType<typeof parser.takeParsedTree>>} */ (
					tree
				)
			);
		}
	},
	language: "markdown",
	refused: [
		(input) => {
			parser.parseMarkdown(input);
		}
	],
	types: parser.NodeType,
	probe: "# a\n\n- *b*\n- [c](d)\n"
};

/**
 * @param {MarkdownParseOptions=} options the dialect and frontmatter for every relation
 * @returns {import("./index").SyntaxInvariants} the document's invariant adapter
 */
const invariantsFor = (options = {}) => ({
	printers: () =>
		PRESETS.map(([name, preset]) => ({
			name,
			minify: printerFor({ ...options, ...preset }),
			says: (text) => markdownMeaning(text, options),
			keeps: (source, printed) => meaningReports(source, printed, options)
		})),
	spans: (source) => markdownSpans(source, options),
	readings: markdownReadings,
	lifecycle: (source) => lifecycleRelation(LIFECYCLE, source),
	slices: (source) => markdownSlices(source, options).reports,
	digest: (source) => markdownPurityDigest(source, options),
	// Copy retains marker spelling instead of canonicalizing it.
	respellings: (printer, source, printed) =>
		printer.name === "copy"
			? []
			: sweepRespellings(printer.minify, source, printed, options),
	cuts: (source) => cutsAt(source, MARKDOWN_CUTS)
});

module.exports = {
	...invariantsFor(),
	MARKDOWN_CUTS,
	PRESETS,
	invariantsFor,
	markdownMeaning,
	markdownPurityDigest,
	markdownSlices,
	markdownSpans,
	meaningReports,
	printerFor,
	sweepRespellings
};
