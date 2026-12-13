/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const {
	A,
	Field,
	Flag,
	NodeType,
	Part,
	ReferenceType,
	SyntaxParser,
	SyntaxTree,
	checkedOf,
	grammar,
	parseMarkdown,
	readParsedTree,
	referenceTypeOf,
	takeParsedTree
} = require("./syntax-core");
const {
	TOKEN_NAME,
	TokenType,
	tokenize: tokenizeSource
} = require("./syntax-tokenizer");

/** @import { S, SyntaxPath, T } from "./syntax-core.js" */
/** @typedef {number} MarkdownNodeRef */
/** @typedef {MarkdownNodeRef} Node */
/** @typedef {"error" | "warning"} ParseErrorSeverity */
/** @import { MarkdownDialect, MarkdownFrontmatterOption } from "./parse-options.js" */
/**
 * @typedef {object} MarkdownParseOptions
 * @property {MarkdownDialect=} dialect `"commonmark"` (default) or `"gfm"`
 * @property {MarkdownFrontmatterOption=} frontmatter recognize YAML/TOML at the document start
 * @property {((input: string, code: string, start: number, end: number, severity: ParseErrorSeverity) => void)=} parseError each parse problem
 */
/**
 * @typedef {object} MarkdownProcessOptions
 * @property {boolean=} tree keep the parsed tree
 * @property {MarkdownDialect=} dialect `"commonmark"` (default) or `"gfm"`
 * @property {MarkdownFrontmatterOption=} frontmatter recognize YAML/TOML at the document start
 * @property {((input: string, code: string, start: number, end: number, severity: ParseErrorSeverity) => void)=} parseError each parse problem
 */
/**
 * @typedef {object} MarkdownPrintOptions
 * @property {"minify" | "beautify"=} mode print mode
 */
/** @typedef {(typeof NodeType)[keyof typeof NodeType]} MarkdownNodeType a `NodeType` member */
/** @typedef {2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26} MarkdownChildType a child of `Field.children` */
/**
 * Markdown's parts by node type, which type each visitor's path.
 * @typedef {{
 * types: MarkdownNodeType,
 * field: typeof Field.children,
 * flag: typeof Flag.ordered | typeof Flag.setext | typeof Flag.spread | typeof Flag.indented | typeof Flag.autolink | typeof Flag.email | typeof Flag.underscore | typeof Flag.task,
 * part: typeof Part.url | typeof Part.title | typeof Part.lang | typeof Part.meta,
 * text: typeof Part.url | typeof Part.title | typeof Part.lang | typeof Part.meta,
 * fields: { 1: typeof Field.children, 2: typeof Field.children, 3: typeof Field.children, 4: never, 5: typeof Field.children, 6: typeof Field.children, 7: typeof Field.children, 8: never, 9: never, 10: typeof Field.children, 11: typeof Field.children, 12: never, 13: typeof Field.children, 14: typeof Field.children, 15: never, 16: never, 17: never, 18: typeof Field.children, 19: typeof Field.children, 20: never, 21: typeof Field.children, 22: typeof Field.children, 23: typeof Field.children, 24: typeof Field.children, 25: typeof Field.children, 26: never },
 * flags: { 1: never, 2: never, 3: typeof Flag.setext, 4: never, 5: never, 6: typeof Flag.ordered | typeof Flag.spread, 7: typeof Flag.spread | typeof Flag.task, 8: typeof Flag.indented, 9: never, 10: typeof Flag.underscore, 11: typeof Flag.underscore, 12: never, 13: typeof Flag.autolink | typeof Flag.email, 14: never, 15: never, 16: never, 17: never, 18: never, 19: never, 20: never, 21: never, 22: never, 23: never, 24: never, 25: never, 26: never },
 * parts: { 1: never, 2: never, 3: never, 4: never, 5: never, 6: never, 7: never, 8: typeof Part.lang | typeof Part.meta, 9: never, 10: never, 11: never, 12: never, 13: typeof Part.url | typeof Part.title, 14: typeof Part.url | typeof Part.title, 15: never, 16: never, 17: typeof Part.url | typeof Part.title, 18: never, 19: never, 20: never, 21: never, 22: never, 23: never, 24: never, 25: never, 26: never },
 * texts: { 1: never, 2: never, 3: never, 4: never, 5: never, 6: never, 7: never, 8: typeof Part.lang | typeof Part.meta, 9: never, 10: never, 11: never, 12: never, 13: typeof Part.url | typeof Part.title, 14: typeof Part.url | typeof Part.title, 15: never, 16: never, 17: typeof Part.url | typeof Part.title, 18: never, 19: never, 20: never, 21: never, 22: never, 23: never, 24: never, 25: never, 26: never },
 * items: { [field: number]: number, 1: MarkdownChildType },
 * }} MarkdownParts
 */
/** @import { CompiledVisitorMap as GenericCompiledVisitorMap, PrintContext as GenericPrintContext, VisitorBucket, TypedNodePath } from "../util/SourceProcessor.js" */
/** @typedef {"_types" | "_starts" | "_ends" | "_flags" | "_listStarts" | "_listLengths" | "_listItems" | "_listItemTop" | "_aux0" | "_aux1" | "_urlStarts" | "_urlEnds" | "_titleStarts" | "_titleEnds" | "_langStarts" | "_langEnds" | "_metaStarts" | "_metaEnds" | "_texts" | "_pendingChildren" | "_nodeCount" | "_nodeCapacity" | "_nodePeak" | "_listItemPeak" | "_nodeGrowHint" | "_listItemGrowHint"} ColumnField */
/** @typedef {SyntaxPath} MarkdownPath */
/**
 * The path a visitor of node type `T` receives, with the run's state `S`.
 * @template [T=number]
 * @template [S=undefined]
 * @typedef {TypedNodePath<MarkdownPath, Node, MarkdownParts, T, S>} MarkdownNodePath
 */
/**
 * A visitor map whose each visitor's path is typed by its node type and run state.
 * @template [S=undefined]
 * @typedef {{
 * 1?: VisitorBucket<MarkdownNodePath<1, S>>,
 * 2?: VisitorBucket<MarkdownNodePath<2, S>>,
 * 3?: VisitorBucket<MarkdownNodePath<3, S>>,
 * 4?: VisitorBucket<MarkdownNodePath<4, S>>,
 * 5?: VisitorBucket<MarkdownNodePath<5, S>>,
 * 6?: VisitorBucket<MarkdownNodePath<6, S>>,
 * 7?: VisitorBucket<MarkdownNodePath<7, S>>,
 * 8?: VisitorBucket<MarkdownNodePath<8, S>>,
 * 9?: VisitorBucket<MarkdownNodePath<9, S>>,
 * 10?: VisitorBucket<MarkdownNodePath<10, S>>,
 * 11?: VisitorBucket<MarkdownNodePath<11, S>>,
 * 12?: VisitorBucket<MarkdownNodePath<12, S>>,
 * 13?: VisitorBucket<MarkdownNodePath<13, S>>,
 * 14?: VisitorBucket<MarkdownNodePath<14, S>>,
 * 15?: VisitorBucket<MarkdownNodePath<15, S>>,
 * 16?: VisitorBucket<MarkdownNodePath<16, S>>,
 * 17?: VisitorBucket<MarkdownNodePath<17, S>>,
 * 18?: VisitorBucket<MarkdownNodePath<18, S>>,
 * 19?: VisitorBucket<MarkdownNodePath<19, S>>,
 * 20?: VisitorBucket<MarkdownNodePath<20, S>>,
 * 21?: VisitorBucket<MarkdownNodePath<21, S>>,
 * 22?: VisitorBucket<MarkdownNodePath<22, S>>,
 * 23?: VisitorBucket<MarkdownNodePath<23, S>>,
 * 24?: VisitorBucket<MarkdownNodePath<24, S>>,
 * 25?: VisitorBucket<MarkdownNodePath<25, S>>,
 * 26?: VisitorBucket<MarkdownNodePath<26, S>>,
 * }} MarkdownVisitorMap
 */
/** @typedef {MarkdownVisitorMap} VisitorMap */
/** @typedef {GenericCompiledVisitorMap<MarkdownPath>} CompiledVisitorMap */
/** @typedef {GenericPrintContext<MarkdownPath, Node, MarkdownPrintOptions>} PrintContext */

/**
 * Read markdown tokens from `pos`, as the tokenizer does.
 * @experimental exposed as `webpack.markdown.syntax.parser.tokenize`; unstable API
 * @param {string} input source text
 * @param {number=} pos where to start
 * @param {import("./syntax-tokenizer").MarkdownTokenCallbacks=} callbacks token callbacks
 * @returns {number} where reading stopped
 */
const tokenize = (input, pos = 0, callbacks = {}) =>
	tokenizeSource(input, pos, callbacks);

module.exports.A = A;
module.exports.Field = Field;
module.exports.Flag = Flag;
module.exports.NodeType = NodeType;
module.exports.Parser = SyntaxParser;
module.exports.Part = Part;
module.exports.ReferenceType = ReferenceType;
module.exports.SyntaxTree = SyntaxTree;
module.exports.TOKEN_NAME = TOKEN_NAME;
module.exports.TokenType = TokenType;
module.exports.checkedOf = checkedOf;
module.exports.grammar = grammar;
module.exports.parseMarkdown = parseMarkdown;
module.exports.readParsedTree = readParsedTree;
module.exports.referenceTypeOf = referenceTypeOf;
module.exports.takeParsedTree = takeParsedTree;
module.exports.tokenize = tokenize;
