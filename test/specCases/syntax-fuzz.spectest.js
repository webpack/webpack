"use strict";

// Generates stylesheets and documents from fixed seeds and holds webpack's CSS
// and HTML parsers and printers to the syntax invariants and to a real browser:
// the DOM webpack's parser builds against the browser's, each printed document's
// DOM and styles against its source's, each stylesheet's computed styles against
// its source's, and a beautified stylesheet's CSSOM against its source's. Then
// fails on every line of the parsers and printers no generated input reached.

const { createHash } = require("crypto");
const fs = require("fs");
const { Session } = require("inspector");
const path = require("path");
const acorn = require("acorn");

// WHY: V8 counts blocks only in code compiled after counting starts, so this
// runs before anything below loads the syntax.
const session = new Session();
session.connect();
session.post("Profiler.enable");
session.post("Profiler.startPreciseCoverage", {
	callCount: true,
	detailed: true
});

const { GENERIC_FONT_FAMILIES } = require("../../lib/css/data");
const { SourceProcessor: CssSourceProcessor } = require("../../lib/css/syntax");
const { TokenType, Tokenizer } = require("../../lib/css/syntax-tokenizer");
const {
	builtinEmbeddedRenderer
} = require("../../lib/html/builtinEmbeddedRenderer");
const {
	SourceProcessor: HtmlSourceProcessor,
	compressionPlugin
} = require("../../lib/html/syntax");
const { parseHtml } = require("../../lib/html/syntax-parser");
const {
	createStylesheetGenerator,
	unwrittenTypes
} = require("../helpers/cssFuzzStylesheet");
const {
	BROWSER_RELATIONS,
	fixtures,
	unexplained
} = require("../helpers/fixture");
const {
	addFuzzReports,
	countFrom,
	reportOf,
	seedsFrom,
	shrink
} = require("../helpers/fuzzFindings");
const { createDocumentGenerator } = require("../helpers/htmlFuzzDocument");
const { createRandom } = require("../helpers/jsFuzzProgram");
const launchBrowser = require("../helpers/launchBrowser");
const serializeHtmlTree = require("../helpers/serializeHtmlTree");
const {
	CSS_OPT_INS,
	CSS_OPT_IN_RELAX,
	HTML_OPT_INS,
	HTML_OPT_IN_RELAX,
	POLICED_PAGE,
	RENDER_WIDTHS,
	cascadeLines,
	compareRenders,
	compareStyles,
	facetDifference,
	installHelpers,
	numericallyEqual
} = require("../helpers/syntaxEquivalence");
const { invariantFindings } = require("../helpers/syntaxInvariants");
const cssInvariants = require("../helpers/syntaxInvariants/css");
const htmlInvariants = require("../helpers/syntaxInvariants/html");

const FIXTURES = path.join(__dirname, "../fixtures");
// The fixtures this suite writes, each standing for one defect it found.
const FIXTURE_PREFIX = "syntax-fuzz-";
const UNREACHED_FILE = path.join(__dirname, "syntax-fuzz.unreached.json");
/** @type {Record<string, Record<string, number>>} */
const UNREACHED = JSON.parse(fs.readFileSync(UNREACHED_FILE, "utf8"));

/** @import { FuzzReport } from "../helpers/fuzzFindings.js" */
/** @import { Facets, HelpedWindow, Relaxation, RenderReport, StyleReport } from "../helpers/syntaxEquivalence.js" */

/** @import { KnownDifference } from "../helpers/fixture.js" */
/** @import { Profiler as InspectorProfiler } from "inspector" */
/** @import { Browser, Page } from "playwright-core" */
/** @import { CssProcessOptions } from "../../lib/css/syntax-parser.js" */
/** @import { HtmlProcessOptions } from "../../lib/html/syntax-parser.js" */
/** @import { Program as AcornProgram } from "acorn" */
/**
 * An ESTree node, its fields named as this file reads them.
 * @typedef {{ type: string, start: number, end: number, name?: string, value?: string, id: FieldNode, key: FieldNode, left: FieldNode & { property?: FieldNode } }} FieldNode
 */
/** @import { SyntaxInvariants } from "../helpers/syntaxInvariants/index.js" */

/**
 * One relation an input breaks, cut down to the smallest input still breaking it.
 * @typedef {object} Finding
 * @property {string} relation what broke
 * @property {string} preset the print options it broke under, `parse` for the parser
 * @property {string} what how it broke
 * @property {string} source the input, cut down
 * @property {{ relation: string, preset: string, what: string }[]} broken every relation the cut input breaks
 */

const SEEDS = seedsFrom("SYNTAX_FUZZ_SEED", [1, 2, 3, 4, 5, 6, 7, 8]);
const INPUTS_PER_SEED = countFrom("SYNTAX_FUZZ_INPUTS", 100);
const FINDINGS_PER_SEED = countFrom("SYNTAX_FUZZ_FINDINGS", Infinity);
// Grows with the inputs, for a long search.
const SEED_TIMEOUT = Math.max(600000, INPUTS_PER_SEED * 3000);

// The pre-nesting target the lowerings run for, as the CSS invariants name it.
const LEGACY_BROWSERS = ["chrome 100", "firefox 100", "safari 15.4"];

/**
 * @param {CssProcessOptions & { mode?: "beautify" }} options print options
 * @returns {(css: string) => string} the CSS printer they name
 */
const cssPrinter = (options) => (css) =>
	/** @type {{ code: string }} */ (
		new CssSourceProcessor().process(css, { mode: "minify", ...options })
	).code;

/**
 * @param {HtmlProcessOptions & { mode?: "beautify" }} options print options
 * @returns {(html: string) => string} the HTML printer they name
 */
const htmlPrinter = (options) => (html) =>
	/** @type {{ code: string }} */ (
		new HtmlSourceProcessor()
			.use(compressionPlugin)
			.process(html, { mode: "minify", ...options })
	).code;

// The option sets the equivalence suite holds its corpora to, and the legacy
// target that runs the lowerings; `relax` sets aside what each rewrites on purpose.
/** @type {{ name: string, print: (source: string) => string, relax: Relaxation[] }[]} */
const CSS_SETS = [
	{
		name: "default",
		print: cssPrinter({ mergeDistantRules: true }),
		relax: []
	},
	{ name: "opt-ins", print: cssPrinter(CSS_OPT_INS), relax: CSS_OPT_IN_RELAX },
	{
		name: "legacy",
		print: cssPrinter({ environment: { browsers: LEGACY_BROWSERS } }),
		// A lowered `light-dark()` switches on the sheet's own color scheme, which
		// one the page sets from outside it, as the dark samples do, never reaches.
		relax: ["prefixes", "color-scheme"]
	}
];
const beautifyCss = cssPrinter({ mode: "beautify" });

/** @type {{ name: string, print: (source: string) => string, relax: Relaxation[] }[]} */
const HTML_SETS = [
	{ name: "default", print: htmlPrinter({}), relax: [] },
	{
		name: "implied-tags",
		print: htmlPrinter({ removeImpliedTags: true }),
		relax: []
	},
	{
		name: "smart-tags",
		print: htmlPrinter({ removeImpliedTags: "smart" }),
		relax: []
	},
	{
		name: "opt-ins",
		print: htmlPrinter(HTML_OPT_INS),
		relax: HTML_OPT_IN_RELAX
	},
	{
		name: "embedded",
		print: htmlPrinter({ renderEmbeddedSource: builtinEmbeddedRenderer() }),
		relax: []
	},
	{ name: "beautify", print: htmlPrinter({ mode: "beautify" }), relax: [] }
];

/**
 * A finding is known where some fixture files its relation under its preset:
 * one fixture stands for a defect until its fix retires the entry.
 * @param {{ relation: string, preset: string }} finding what broke
 * @param {KnownDifference[]} known the differences fixtures file
 * @returns {KnownDifference | undefined} the entry that names it
 */
const knownEntry = (finding, known) =>
	known.find(
		(entry) =>
			entry.relation === finding.relation &&
			(entry.presets === undefined || entry.presets.includes(finding.preset))
	);

/**
 * What a seed found that no fixture files. With `SYNTAX_FUZZ_WRITE` set, each
 * cut input is written as a fixture filing everything it breaks, to be named
 * and explained, and counts as known for the seeds after it.
 * @param {Finding[]} findings what broke over a seed and no fixture files
 * @param {KnownDifference[]} known the differences fixtures file, added to
 * @param {"css" | "html"} lang the language
 * @returns {string[]} one report per finding
 */
const unknown = (findings, known, lang) => {
	/** @type {string[]} */
	const out = [];
	for (const finding of findings) {
		out.push(
			`${finding.relation} [${finding.preset}] ${
				finding.what
			}\n${JSON.stringify(finding.source)}`
		);
		if (!process.env.SYNTAX_FUZZ_WRITE) continue;
		const digest = createHash("sha256")
			.update(finding.source)
			.digest("hex")
			.slice(0, 8);
		const dir = path.join(FIXTURES, lang, `${FIXTURE_PREFIX}${digest}`);
		fs.mkdirSync(dir, { recursive: true });
		fs.writeFileSync(path.join(dir, `index.${lang}`), finding.source);
		/** @type {KnownDifference[]} */
		const entries = [];
		for (const { relation, preset, what } of finding.broken) {
			// A browser's report names the difference first; a relation's repro
			// ends with the printed text it reads.
			const lines = what.split("\n");
			const contains = BROWSER_RELATIONS.has(relation)
				? lines[0]
				: lines[lines.length - 1];
			const same = entries.find(
				(one) => one.relation === relation && one.contains === contains
			);
			if (same === undefined) {
				entries.push({ relation, contains, presets: [preset], why: "" });
			} else if (same.presets && !same.presets.includes(preset)) {
				same.presets.push(preset);
			}
		}
		fs.writeFileSync(
			path.join(dir, "expected.json"),
			`${JSON.stringify(entries, null, "\t")}\n`
		);
		known.push(...entries);
	}
	return out;
};

/**
 * Every difference this suite's fixtures file, each known for its relation
 * under its presets in every seed (`knownEntry`). A fixture outside this suite
 * answers only for its own input, so its entries are left out.
 * @param {"css" | "html"} lang the language
 * @returns {KnownDifference[]} their `expected.json` entries
 */
const knownOf = (lang) =>
	fixtures(lang)
		.filter((entry) => entry.name.startsWith(FIXTURE_PREFIX))
		.flatMap((entry) => [...entry.expected, ...entry.expectedBrowser]);

/**
 * Runs in the page: each document's tree as the browser builds it, in the
 * html5lib format `serializeHtmlTree` writes webpack's in.
 * @param {string[]} documents the documents
 * @returns {string[]} one tree per document
 */
const browserTrees = (documents) => {
	const XLINK = "http://www.w3.org/1999/xlink";
	const XML = "http://www.w3.org/XML/1998/namespace";
	const XMLNS = "http://www.w3.org/2000/xmlns/";
	const PREFIX = {
		"http://www.w3.org/2000/svg": "svg ",
		"http://www.w3.org/1998/Math/MathML": "math "
	};
	/**
	 * @param {Attr} attribute an attribute
	 * @returns {string} its name as html5lib writes it
	 */
	const attributeName = (attribute) => {
		if (attribute.namespaceURI === XLINK) return `xlink ${attribute.localName}`;
		if (attribute.namespaceURI === XML) return `xml ${attribute.localName}`;
		if (attribute.namespaceURI === XMLNS) {
			return attribute.localName === "xmlns"
				? "xmlns"
				: `xmlns ${attribute.localName}`;
		}
		return attribute.localName;
	};
	return documents.map((html) => {
		const doc = new DOMParser().parseFromString(html, "text/html");
		/** @type {string[]} */
		const lines = [];
		/**
		 * @param {Node} parent the node whose children are written
		 * @param {number} depth their depth
		 */
		const write = (parent, depth) => {
			const indent = `| ${"  ".repeat(depth)}`;
			for (const node of parent.childNodes) {
				if (node.nodeType === Node.DOCUMENT_TYPE_NODE) {
					const doctype = /** @type {DocumentType} */ (node);
					const ids =
						doctype.publicId !== "" || doctype.systemId !== ""
							? ` "${doctype.publicId}" "${doctype.systemId}"`
							: "";
					lines.push(`${indent}<!DOCTYPE ${doctype.name}${ids}>`);
				} else if (node.nodeType === Node.COMMENT_NODE) {
					lines.push(`${indent}<!-- ${/** @type {Comment} */ (node).data} -->`);
				} else if (node.nodeType === Node.PROCESSING_INSTRUCTION_NODE) {
					const instruction = /** @type {ProcessingInstruction} */ (node);
					lines.push(`${indent}<?${instruction.target} ${instruction.data}?>`);
				} else if (node.nodeType === Node.TEXT_NODE) {
					lines.push(`${indent}"${/** @type {Text} */ (node).data}"`);
				} else if (node.nodeType === Node.ELEMENT_NODE) {
					const element = /** @type {Element} */ (node);
					const prefix =
						/** @type {Record<string, string>} */ (PREFIX)[
							element.namespaceURI || ""
						] || "";
					lines.push(`${indent}<${prefix}${element.localName}>`);
					const attributes = [...element.attributes]
						.map((attribute) => [attributeName(attribute), attribute.value])
						.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
					for (const [name, value] of attributes) {
						lines.push(`| ${"  ".repeat(depth + 1)}${name}="${value}"`);
					}
					if (element instanceof HTMLTemplateElement) {
						lines.push(`| ${"  ".repeat(depth + 1)}content`);
						write(element.content, depth + 2);
					} else {
						write(element, depth + 1);
					}
				}
			}
		};
		write(doc, 0);
		return lines.join("\n");
	});
};

/**
 * Runs in the page: each stylesheet's top-level rules as the browser
 * serializes them, read from a `<style>`, which keeps the `@import` rules
 * `replaceSync` drops; the page's policy keeps them from loading.
 * @param {string[]} sheets the stylesheets
 * @returns {string[][]} one list of rules per sheet
 */
const browserRules = (sheets) =>
	sheets.map((text) => {
		const element = document.createElement("style");
		element.textContent = text;
		document.head.append(element);
		const rules = [
			.../** @type {CSSStyleSheet} */ (element.sheet).cssRules
		].map((rule) => rule.cssText);
		element.remove();
		return rules;
	});

/** @type {Map<number, string>} */
const CLOSERS = new Map([
	[TokenType.Function, ")"],
	[TokenType.LeftParenthesis, ")"],
	[TokenType.LeftSquareBracket, "]"],
	[TokenType.LeftCurlyBracket, "}"]
]);

/**
 * @param {string} css a stylesheet
 * @returns {string} it with every block its end leaves open closed
 */
const closeBlocks = (css) => {
	// A `\` the input ends after is an escape of U+FFFD (CSS Syntax §4.3.7).
	css = css.replace(/(?<!\\)((?:\\\\)*)\\$/, "$1\uFFFD");
	const stream = new Tokenizer(css);
	/** @type {string[]} */
	const open = [];
	for (;;) {
		const { type, start } = stream.consume();
		if (type === TokenType.EOF) break;
		const closer = CLOSERS.get(type);
		if (closer !== undefined) {
			open.push(closer);
		} else if (open[open.length - 1] === css[start]) {
			open.pop();
		}
	}
	return css + open.reverse().join("");
};

/**
 * A stylesheet without the `;`s ending no statement, which the spec discards
 * (CSS Syntax §5.4.5) and Chrome takes into an at-rule's next selector.
 * @param {string} css a stylesheet
 * @returns {string} it without each `;` after a `{`, a `}` or another `;`
 */
const withoutEmptyStatements = (css) => {
	const stream = new Tokenizer(css);
	let out = "";
	let from = 0;
	let ended = false;
	for (;;) {
		const { type, start, end } = stream.consume();
		if (type === TokenType.EOF) break;
		if (type === TokenType.Semicolon && ended) {
			out += css.slice(from, start);
			from = end;
		} else if (type !== TokenType.Whitespace) {
			ended =
				type === TokenType.Semicolon ||
				type === TokenType.LeftCurlyBracket ||
				type === TokenType.RightCurlyBracket;
		}
	}
	return out + css.slice(from);
};

/**
 * A stylesheet with each rule a keyframe holds ended by a `;`, as CSS Syntax
 * §5.5.4 reads one: Chrome drops the declaration after such a rule with it.
 * @param {string} css a stylesheet
 * @returns {string} it with a `;` after each such rule
 */
const withKeyframeRulesEnded = (css) => {
	const stream = new Tokenizer(css);
	/** @type {{ closer: string, keyframes: boolean, custom: boolean }[]} */
	const open = [];
	let out = "";
	let from = 0;
	// Whether the statement being read is an `@keyframes`, or a custom property.
	let keyframes = false;
	let custom = false;
	let begins = true;
	for (;;) {
		const { type, start, end } = stream.consume();
		if (type === TokenType.EOF) break;
		if (type === TokenType.Whitespace || type === TokenType.Comment) continue;
		const text = css.slice(start, end);
		if (begins) {
			keyframes =
				type === TokenType.AtKeyword && /^@(?:-\w+-)?keyframes$/i.test(text);
			custom = text.startsWith("--");
			begins = false;
		}
		const closer = CLOSERS.get(type);
		if (closer !== undefined) {
			open.push({ closer, keyframes, custom });
			begins = closer === "}";
		} else if (open.length > 0 && open[open.length - 1].closer === text) {
			const block = open[open.length - 1];
			open.pop();
			if (text !== "}") continue;
			// A block in a custom property's value ends no statement.
			custom = block.custom;
			if (!custom && open.length > 1 && open[open.length - 2].keyframes) {
				out += `${css.slice(from, end)};`;
				from = end;
			}
			begins = !custom;
		} else if (type === TokenType.Semicolon) {
			begins = true;
		}
	}
	return out + css.slice(from);
};

/**
 * Runs in the page: each document's facets, as `htmlFacets` reports them.
 * @param {{ source: string, relax: Relaxation[] }[]} documents the documents
 * @returns {Facets[]} one per document
 */
const browserFacets = (documents) => {
	const { htmlFacets } = /** @type {HelpedWindow} */ (window).__eq;
	return documents.map(({ source, relax }) => htmlFacets(source, relax));
};

/**
 * Runs in the page: each declared `style` attribute as the browser serializes
 * it, with its element's name, in document order, template contents included.
 * A relaxed set never drops or reorders an element holding declarations.
 * @param {string[]} documents the documents
 * @returns {string[][]} one list per document
 */
const inlineStyles = (documents) =>
	documents.map((html) => {
		/** @type {string[]} */
		const out = [];
		/**
		 * @param {ParentNode} parent where to look
		 * @returns {void}
		 */
		const walk = (parent) => {
			for (const child of parent.children) {
				const text = child.hasAttribute("style")
					? /** @type {HTMLElement} */ (child).style.cssText
					: "";
				if (text !== "") out.push(`${child.localName}{${text}}`);
				if (child instanceof HTMLTemplateElement) walk(child.content);
				walk(child);
			}
		};
		walk(new DOMParser().parseFromString(html, "text/html"));
		return out;
	});

/**
 * Runs in the page: whether each document holds a `style` attribute or a
 * `<style>`, template contents included, as the browser parses it.
 * @param {string[]} documents the documents
 * @returns {boolean[]} one answer per document
 */
const holdsStyles = (documents) =>
	documents.map((html) => {
		/**
		 * @param {ParentNode} parent where to look
		 * @returns {boolean} whether it holds one
		 */
		const holds = (parent) =>
			[...parent.children].some(
				(child) =>
					child.hasAttribute("style") ||
					child.localName === "style" ||
					(child instanceof HTMLTemplateElement && holds(child.content)) ||
					holds(child)
			);
		return holds(new DOMParser().parseFromString(html, "text/html"));
	});

// A string the CSSOM serializes, always double-quoted.
const CSS_STRING = /"(?:[^"\\]|\\.)*"/g;

// A comment no two tokens would join across once it is gone: one after a
// space or an opener, or before a space or a closer. An engine echoes one where
// it keeps a condition's text, and a beautified print drops it.
const LOOSE_COMMENT =
	/(?<=^|[\s([{,;:)\]}])\s*\/\*(?:[^*]|\*(?!\/))*\*\/\s*|\s*\/\*(?:[^*]|\*(?!\/))*\*\/\s*(?=$|[\s)\]},;])/g;

// Where a custom property's value opens a `{}` block.
const BLOCK_VALUE = /(?<![\w-])--[^\s:;{}]*:\s*\{/g;

// What a block holds: an unquoted `url()` or an escape, kept as it is and
// captured, or a brace, a separator or CSS whitespace, which layout moves.
const BLOCK_PART =
	/((?<![\w-])url\((?:\\[^]|[^\\)"'])*\)|\\[^])|[\t\n\f\r ]*([{}:;])[\t\n\f\r ]*|[\t\n\f\r ]+/gi;

/**
 * A serialized rule with each block a custom property holds on one line: an
 * engine echoes its spaces, which a beautified print lays out.
 * @param {string} rule a rule, its strings emptied
 * @returns {string} the rule, those blocks spaced one way
 */
const withoutBlockLayout = (rule) => {
	let out = "";
	let from = 0;
	for (const match of rule.matchAll(BLOCK_VALUE)) {
		if (match.index < from) continue;
		const start = match.index + match[0].length - 1;
		out += rule.slice(from, start);
		from = start;
		let depth = 0;
		// Where the last `;` ended, when nothing has followed it.
		let end = -1;
		BLOCK_PART.lastIndex = start;
		do {
			const part = BLOCK_PART.exec(rule);
			if (part === null) break;
			const [text, kept, mark] = part;
			out += rule.slice(from, part.index);
			from = part.index + text.length;
			if (mark === "{") {
				depth++;
			} else if (mark === "}") {
				depth--;
				// The last declaration's `;` is layout, an escaped one is not.
				if (end === part.index) out = out.slice(0, -1);
			}
			end = mark === ";" ? from : -1;
			out += kept || mark || " ";
		} while (depth > 0);
	}
	return out + rule.slice(from);
};

/**
 * A serialized rule's text outside its strings, each comment no tokens would
 * join across dropped, with the space around it.
 * @param {string} rule a rule
 * @returns {string} what it says outside its strings
 */
const ruleTokens = (rule) =>
	withoutBlockLayout(
		rule
			.replace(CSS_STRING, '""')
			.replace(LOOSE_COMMENT, (comment) => (/^\s|\s$/.test(comment) ? " " : ""))
			// An engine echoes what it cannot read after an import's url.
			.replace(/^@import.*/, (rule) =>
				rule
					.replace(/(?<=\()\s+|\s+(?=\))/g, "")
					.replace(/selector\([^()]*/gi, (selector) =>
						selector.replace(/\s*([>+]|~(?!\s*=))\s*/g, "$1")
					)
			)
			// An engine echoes a container condition it cannot read, its spaces and
			// the case of its functions included.
			.replace(/^@container.*(?= \{\s)/, (prelude) =>
				prelude
					.replace(/:\s+/g, ":")
					.replace(/\b(?:scroll-state|style)\(/gi, (name) => name.toLowerCase())
			)
	);

/**
 * Two serialized rules alike: their strings exactly, the rest within the
 * printer's numeric rounding.
 * @param {string} one a rule
 * @param {string} other another
 * @returns {boolean} whether they are alike
 */
const sameRule = (one, other) =>
	(one.match(CSS_STRING) || []).join("\n") ===
		(other.match(CSS_STRING) || []).join("\n") &&
	numericallyEqual(ruleTokens(one), ruleTokens(other));

/**
 * @param {string[]} before one sheet's rules
 * @param {string[]} after another's
 * @returns {string} the first rule they differ in, "" when none does
 */
const ruleDifference = (before, after) => {
	if (before.length !== after.length) {
		return `rules: ${before.length} vs ${after.length}`;
	}
	const at = before.findIndex((rule, i) => !sameRule(rule, after[i]));
	return at === -1
		? ""
		: `rule ${at}: ${JSON.stringify(before[at])} vs ${JSON.stringify(
				after[at]
			)}`;
};

// The files the generated inputs have to reach every line of.
const COVERED_FILES = [
	"lib/css/syntax-tokenizer.js",
	"lib/css/syntax-parser.js",
	"lib/css/syntax-printer.js",
	"lib/html/syntax-tokenizer.js",
	"lib/html/syntax-parser.js",
	"lib/html/syntax-printer.js"
];

// A line holding only closing punctuation or a comment runs nothing itself.
const NO_CODE = /^(?:[)\]};,]*|\/\/.*|\/?\*.*)$/;

/**
 * How the counted runs left a script: which offsets ran, and its functions.
 * @typedef {{ text: string, ran: Uint8Array }} Reach
 */

/** @type {Map<string, Reach>} */
const reach = new Map();

/**
 * Take what V8 counted since the last take, which resets the counts. Kept, it
 * marks each offset of `COVERED_FILES` that ran; a shrink's and a fixture's
 * runs are not kept, so a fixed defect does not leave lines unreached.
 * @param {boolean} keep whether the runs since the last take count
 * @returns {void}
 */
const takeCoverage = (keep) => {
	/** @type {InspectorProfiler.ScriptCoverage[]} */
	let scripts = [];
	session.post("Profiler.takePreciseCoverage", (error, answer) => {
		if (error) throw error;
		scripts = answer.result;
	});
	if (!keep) return;
	for (const file of COVERED_FILES) {
		const full = path.join(__dirname, "../..", file);
		const script = scripts.find(
			(one) => one.url === full || one.url === `file://${full}`
		);
		if (script === undefined) continue;
		let known = reach.get(file);
		if (known === undefined) {
			const text = fs.readFileSync(full, "utf8");
			known = { text, ran: new Uint8Array(text.length) };
			reach.set(file, known);
		}
		const ranges = script.functions.flatMap((one) => one.ranges);
		// Ranges nest, so painting the outer ones first leaves each offset with
		// the count of the innermost range holding it.
		ranges.sort(
			(a, b) => a.startOffset - b.startOffset || b.endOffset - a.endOffset
		);
		const counts = new Uint32Array(known.text.length);
		for (const { startOffset, endOffset, count } of ranges) {
			counts.fill(count, startOffset, endOffset);
		}
		for (let at = 0; at < counts.length; at++) {
			if (counts[at] > 0) known.ran[at] = 1;
		}
	}
};

/**
 * Each offset's innermost named function, qualified by the classes and
 * functions holding it, read off the source: V8 lists only the functions it
 * compiled, which depends on what ran.
 * @param {string} text a script's source
 * @returns {string[]} the qualified name per offset, "" outside every function
 */
const functionNames = (text) => {
	/** @type {{ start: number, end: number, name: string }[]} */
	const named = [];
	/**
	 * @param {FieldNode} node an ESTree node
	 * @param {string} name what its parent calls it
	 * @param {string} scope the qualified name of what holds it
	 */
	const walk = (node, name, scope) => {
		let inner = scope;
		const isFunction =
			node.type === "FunctionDeclaration" ||
			node.type === "FunctionExpression" ||
			node.type === "ArrowFunctionExpression";
		if (
			isFunction ||
			node.type === "ClassDeclaration" ||
			node.type === "ClassExpression"
		) {
			const own = node.id ? /** @type {string} */ (node.id.name) : name;
			if (own !== "") {
				inner = scope === "" ? own : `${scope}.${own}`;
				if (isFunction) {
					named.push({ start: node.start, end: node.end, name: inner });
				}
			}
		}
		for (const [key, value] of Object.entries(node)) {
			const children = Array.isArray(value) ? value : [value];
			for (const child of children) {
				if (
					child === null ||
					typeof child !== "object" ||
					!("type" in child) ||
					!child.type
				) {
					continue;
				}
				/** @type {string} */
				let childName = "";
				if (node.type === "VariableDeclarator" && key === "init") {
					childName = node.id.name || "";
				} else if (
					(node.type === "Property" || node.type === "MethodDefinition") &&
					key === "value"
				) {
					childName = node.key.name || node.key.value || "";
				} else if (node.type === "AssignmentExpression" && key === "right") {
					childName = node.left.property ? node.left.property.name || "" : "";
				}
				walk(child, childName, inner);
			}
		}
	};
	walk(
		/** @type {FieldNode & AcornProgram} */ (
			acorn.parse(text, { ecmaVersion: "latest", sourceType: "script" })
		),
		"",
		""
	);
	named.sort((a, b) => a.start - b.start || b.end - a.end);
	/** @type {string[]} */
	const names = Array.from({ length: text.length }, () => "");
	for (const { start, end, name } of named) names.fill(name, start, end);
	return names;
};

/**
 * Every line of a script no counted run entered, each named by the innermost
 * named function holding it: a name moves less than a line number as the file
 * changes.
 * @param {Reach} script how the counted runs left it
 * @returns {string[]} `function: line` for each line no run entered, in order
 */
const unreachedLines = ({ text, ran }) => {
	const names = functionNames(text);
	/** @type {string[]} */
	const out = [];
	let start = 0;
	for (const line of text.split("\n")) {
		const code = line.trim();
		if (!NO_CODE.test(code)) {
			let entered = false;
			for (let at = 0; at < line.length && !entered; at++) {
				entered = line.charCodeAt(at) > 32 && ran[start + at] === 1;
			}
			if (!entered) {
				out.push(`${names[start + line.length - code.length]}: ${code}`);
			}
		}
		start += line.length + 1;
	}
	return out;
};

/**
 * Each function's unreached lines, counted: a record of counts stays small
 * where one of lines would run to thousands.
 * @param {string[]} lines `function: line` for each line no run entered
 * @returns {Record<string, number>} how many each function holds
 */
const countByFunction = (lines) => {
	/** @type {Record<string, number>} */
	const counts = Object.create(null);
	for (const line of lines) {
		const name = line.slice(0, line.indexOf(": ")) || "(top level)";
		counts[name] = (counts[name] || 0) + 1;
	}
	return counts;
};

/**
 * What moved against the record: a function holding more unreached lines than
 * recorded fails with those lines, and so does one holding fewer, whose count
 * has to go down with it.
 * @param {Record<string, Record<string, number>>} recorded each file's unreached lines per function
 * @param {Record<string, string[]>} found each file's unreached lines in this run
 * @returns {string[]} one entry per function that moved
 */
const lineChanges = (recorded, found) => {
	/** @type {string[]} */
	const out = [];
	for (const file of COVERED_FILES) {
		const counts = countByFunction(found[file]);
		const record = recorded[file] || {};
		for (const name of new Set([
			...Object.keys(record),
			...Object.keys(counts)
		])) {
			const now = counts[name] || 0;
			const before = Object.prototype.hasOwnProperty.call(record, name)
				? record[name]
				: 0;
			if (now > before) {
				const lines = found[file].filter((line) =>
					line.startsWith(`${name === "(top level)" ? "" : name}: `)
				);
				out.push(
					`${file} ${name}: ${now} unreached, ${before} recorded\n${lines.join(
						"\n"
					)}`
				);
			} else if (now < before) {
				out.push(
					`${file} ${name}: ${now} unreached, ${before} recorded; lower the record`
				);
			}
		}
	}
	return out;
};

describe("syntax fuzz generators", () => {
	it("write the same inputs for a seed every time", () => {
		const one = createStylesheetGenerator(7, createRandom);
		const other = createStylesheetGenerator(7, createRandom);
		const page = createDocumentGenerator(7, createRandom);
		const samePage = createDocumentGenerator(7, createRandom);
		for (let i = 0; i < 5; i++) {
			expect(other.stylesheet()).toBe(one.stylesheet());
			expect(other.declarations()).toBe(one.declarations());
			expect(samePage()).toBe(page());
		}
	});
});

describe("syntax fuzz in real chrome", () => {
	/** @type {Browser} */
	let browser;
	/** @type {Page} */
	let page;
	const knownCss = knownOf("css");
	const knownHtml = knownOf("html");
	// WHY: a shrink warms caches a later generated input would have filled, and
	// leaves them filled, so only a run that cut nothing down counts lines.
	let shrank = false;
	let seedsDone = 0;
	/** @type {FuzzReport[]} */
	const reports = [];

	beforeAll(async () => {
		browser = await launchBrowser({ browser: "chrome" });
	}, 120000);

	beforeEach(async () => {
		page = await browser.newPage();
		await page.setContent(POLICED_PAGE);
		await page.evaluate(installHelpers, [...GENERIC_FONT_FAMILIES]);
	});

	afterEach(async () => {
		await page.close();
	});

	afterAll(async () => {
		session.disconnect();
		addFuzzReports(reports);
		if (browser) await browser.close();
	});

	/**
	 * Every relation one stylesheet breaks in the browser.
	 * @param {string} source the stylesheet
	 * @returns {Promise<{ relation: string, preset: string, what: string }[]>} what broke
	 */
	const cssBrowserFindings = async (source) => {
		/** @type {{ relation: string, preset: string, what: string }[]} */
		const out = [];
		/** @type {{ name: string, before: string, after: string, relax: Relaxation[] }[]} */
		const pairs = Array.from(CSS_SETS, (set) => ({
			name: set.name,
			before: source,
			after: set.print(source),
			relax: set.relax
		}));
		/** @type {StyleReport[]} */
		let reports = await page.evaluate(compareStyles, { pairs, types: [] });
		const stated = withKeyframeRulesEnded(withoutEmptyStatements(source));
		if (stated !== source && reports.some((r) => cascadeLines(r).length > 0)) {
			reports = await page.evaluate(compareStyles, {
				pairs: pairs.map((pair) => ({ ...pair, before: stated })),
				types: []
			});
		}
		for (const report of reports) {
			const lines = cascadeLines(report);
			if (lines.length > 0) {
				out.push({ relation: "styles", preset: report.name, what: lines[0] });
			}
		}
		const [before, closed, after] = await page.evaluate(browserRules, [
			source,
			closeBlocks(source),
			beautifyCss(source)
		]);
		const what = ruleDifference(before, after);
		// A custom property left open is echoed open, and a print closes it.
		if (what !== "" && ruleDifference(closed, after) !== "") {
			out.push({ relation: "cssom", preset: "beautify", what });
		}
		return out;
	};

	/**
	 * Every relation one document breaks in the browser.
	 * @param {string} source the document
	 * @returns {Promise<{ relation: string, preset: string, what: string }[]>} what broke
	 */
	const htmlBrowserFindings = async (source) => {
		const [tree] = await page.evaluate(browserTrees, [source]);
		const mine = serializeHtmlTree(parseHtml(source));
		if (mine !== tree) {
			const a = mine.split("\n");
			const b = tree.split("\n");
			let at = 0;
			while (a[at] === b[at]) at++;
			// The DOM the browser builds is not the one the printer kept, so what
			// the prints build is no measure of them.
			return [
				{
					relation: "dom",
					preset: "parse",
					what: `line ${at + 1}: ${a[at]} vs ${b[at]}`
				}
			];
		}
		const printed = HTML_SETS.map((set) => ({
			name: set.name,
			relax: set.relax,
			after: set.print(source)
		}));
		/** @type {{ relation: string, preset: string, what: string }[]} */
		const out = [];
		const holds = await page.evaluate(holdsStyles, [
			source,
			...printed.map(({ after }) => after)
		]);
		const facets = await page.evaluate(browserFacets, [
			{ source, relax: [] },
			...printed.map(({ after, relax }) => ({ source: after, relax }))
		]);
		/** @type {{ name: string, before: string, after: string, relax: Relaxation[] }[]} */
		const sheets = [];
		/** @type {{ name: string, before: string, after: string }[]} */
		const renders = [];
		for (const [i, { name, relax, after }] of printed.entries()) {
			const before =
				relax.length === 0
					? facets[0]
					: (await page.evaluate(browserFacets, [{ source, relax }]))[0];
			const what = facetDifference(before, facets[i + 1]);
			if (what !== "") {
				out.push({ relation: "facets", preset: name, what });
				continue;
			}
			// A merge joins sheets, so where it may, both sides are one sheet.
			const [mine, theirs] = [before.styles, facets[i + 1].styles].map(
				(styles) =>
					relax.includes("merged-styles") ? [styles.join("\n")] : styles
			);
			if (mine.length !== theirs.length) {
				out.push({
					relation: "facets",
					preset: name,
					what: `styles: ${mine.length} vs ${theirs.length}`
				});
				continue;
			}
			for (const [at, sheet] of mine.entries()) {
				if (sheet !== theirs[at]) {
					sheets.push({ name, before: sheet, after: theirs[at], relax });
				}
			}
			// The facets leave a `style` attribute to a render, and a sheet's text
			// can be part of what a page shows, as an option's label.
			if (relax.length === 0 && (holds[0] || holds[i + 1])) {
				renders.push({ name, before: source, after });
			} else if (relax.length > 0) {
				// A render cannot set aside what a relaxed set rewrites on purpose.
				const [own, printedOwn] = await page.evaluate(inlineStyles, [
					source,
					after
				]);
				// No relaxed set minifies CSS, so nothing may round a declaration.
				if (own.join("\n") !== printedOwn.join("\n")) {
					out.push({
						relation: "styles",
						preset: name,
						what: `inline styles: ${JSON.stringify(own)} vs ${JSON.stringify(
							printedOwn
						)}`
					});
				}
			}
		}
		if (sheets.length > 0) {
			/** @type {StyleReport[]} */
			const reports = await page.evaluate(compareStyles, {
				pairs: sheets,
				types: []
			});
			for (const report of reports) {
				const lines = cascadeLines(report);
				if (lines.length > 0) {
					out.push({ relation: "styles", preset: report.name, what: lines[0] });
				}
			}
		}
		if (renders.length > 0) {
			/** @type {RenderReport[]} */
			const reports = await page.evaluate(compareRenders, {
				pairs: renders,
				// The narrower of the widths the equivalence suite renders at.
				width: RENDER_WIDTHS[0]
			});
			for (const { name, differences } of reports) {
				if (differences.length > 0) {
					out.push({ relation: "renders", preset: name, what: differences[0] });
				}
			}
		}
		return out;
	};

	/**
	 * Every relation each input breaks, each cut down to what still breaks it, up
	 * to `SYNTAX_FUZZ_FINDINGS` of them.
	 * @param {number} seed the seed the inputs come from
	 * @param {string[]} sources the inputs
	 * @param {SyntaxInvariants} invariants the syntax's invariants
	 * @param {(source: string) => Promise<{ relation: string, preset: string, what: string }[]>} inBrowser the browser's relations
	 * @param {KnownDifference[]} known the differences fixtures file
	 * @returns {Promise<Finding[]>} what broke
	 */
	const findingsOf = async (seed, sources, invariants, inBrowser, known) => {
		/**
		 * @param {string} source an input
		 * @returns {Promise<{ relation: string, preset: string, what: string }[]>} every relation it breaks
		 */
		const broken = async (source) => [
			...invariantFindings(invariants, [["fuzz", source]]).map(
				({ preset, report }) => ({
					relation: report.relation,
					preset,
					what: `${report.what}\n${report.repro}`
				})
			),
			...(await inBrowser(source))
		];
		/** @type {Finding[]} */
		const out = [];
		// One input per relation and preset is cut down: the rest of the seed
		// would only repeat it.
		/** @type {Set<string>} */
		const seen = new Set();
		for (const source of sources) {
			if (out.length >= FINDINGS_PER_SEED) break;
			for (const found of await broken(source)) {
				if (out.length >= FINDINGS_PER_SEED) break;
				const key = `${found.relation} ${found.preset}`;
				if (seen.has(key) || knownEntry(found, known) !== undefined) continue;
				seen.add(key);
				takeCoverage(true);
				shrank = true;
				/**
				 * @param {{ relation: string, preset: string }} one a relation broken
				 * @returns {boolean} whether it is the one found
				 */
				const same = (one) =>
					one.relation === found.relation && one.preset === found.preset;
				/** @type {string} */
				let cut;
				/** @type {{ relation: string, preset: string, what: string }[]} */
				let all;
				try {
					cut = await shrink(source, async (smaller) =>
						(await broken(smaller)).some(same)
					);
					all = await broken(cut);
				} finally {
					takeCoverage(false);
				}
				// A browser finding may not repeat; it is then reported as first seen.
				const smallest = all.find(same) || found;
				out.push({ ...smallest, source: cut, broken: all });
				reports.push(reportOf(`Seed ${seed}`, cut, smallest));
			}
		}
		takeCoverage(true);
		seedsDone++;
		return out;
	};

	it("writes a value for every type mdn-data names", () => {
		expect(unwrittenTypes()).toEqual([]);
	});

	for (const seed of SEEDS) {
		it(
			`css seed ${seed}`,
			async () => {
				const { stylesheet } = createStylesheetGenerator(seed, createRandom);
				const sources = Array.from({ length: INPUTS_PER_SEED }, stylesheet);
				const findings = await findingsOf(
					seed,
					sources,
					cssInvariants,
					cssBrowserFindings,
					knownCss
				);
				expect(unknown(findings, knownCss, "css")).toEqual([]);
			},
			SEED_TIMEOUT
		);

		it(
			`html seed ${seed}`,
			async () => {
				const next = createDocumentGenerator(seed, createRandom);
				const sources = Array.from({ length: INPUTS_PER_SEED }, next);
				const findings = await findingsOf(
					seed,
					sources,
					htmlInvariants,
					htmlBrowserFindings,
					knownHtml
				);
				expect(unknown(findings, knownHtml, "html")).toEqual([]);
			},
			SEED_TIMEOUT
		);
	}

	it("reaches every line of the CSS and HTML parsers and printers", () => {
		if (process.env.SYNTAX_FUZZ_SEED || process.env.SYNTAX_FUZZ_INPUTS) return;
		if (shrank || seedsDone !== SEEDS.length * 2) {
			throw new Error(
				"lines are counted only over a run whose every seed finished and cut no finding down; fix or file the findings, then run again"
			);
		}
		/** @type {Record<string, string[]>} */
		const reached = {};
		for (const file of COVERED_FILES) {
			const script = reach.get(file);
			if (script === undefined) throw new Error(`${file} never loaded`);
			reached[file] = unreachedLines(script);
		}
		if (process.env.SYNTAX_FUZZ_UPDATE) {
			/** @type {Record<string, Record<string, number>>} */
			const record = {};
			for (const file of COVERED_FILES) {
				record[file] = countByFunction(reached[file]);
			}
			fs.writeFileSync(
				UNREACHED_FILE,
				`${JSON.stringify(record, null, "\t")}\n`
			);
			return;
		}
		expect(lineChanges(UNREACHED, reached)).toEqual([]);
	});

	for (const [lang, inBrowser] of /** @type {const} */ ([
		["css", cssBrowserFindings],
		["html", htmlBrowserFindings]
	])) {
		it(`holds each ${lang} fixture to what it files for the browser`, async () => {
			/** @type {string[]} */
			const left = [];
			for (const entry of fixtures(lang)) {
				// A fixed finding keeps its fixture, which holds the fix to the browser.
				if (
					entry.expectedBrowser.length === 0 &&
					!entry.name.startsWith("syntax-fuzz-")
				) {
					continue;
				}
				const found = (await inBrowser(entry.source)).map(
					({ relation, preset, what }) => ({
						preset,
						report: { relation, what, repro: what }
					})
				);
				for (const line of unexplained(
					found,
					entry.expectedBrowser,
					entry.source
				)) {
					left.push(`${entry.name}: ${line}`);
				}
			}
			expect(left).toEqual([]);
		});
	}
});
