"use strict";

// Generates whole Markdown documents from seeds and holds webpack's parser and
// printer to the syntax invariants and, for CommonMark, to two independent
// parsers: a finding is what both read or render apart from webpack.

const {
	countFrom,
	searchFindings,
	seedsFrom
} = require("../helpers/fuzzFindings");
const { createRandom } = require("../helpers/jsFuzzProgram");
const {
	parseCommonmark,
	renderCommonmark,
	semanticTree
} = require("../helpers/markdownCommonmark");
const {
	createMarkdownDocumentGenerator
} = require("../helpers/markdownFuzzDocument");
const { mdastFirstDiff, toMdast } = require("../helpers/markdownMdast");
const {
	loadMarkdownReference,
	normalizeHtml
} = require("../helpers/markdownReference");
const { invariantFindings } = require("../helpers/syntaxInvariants");
const {
	invariantsFor,
	printerFor
} = require("../helpers/syntaxInvariants/markdown");

/** @import { Broken } from "../helpers/fuzzFindings.js" */
/** @import { Dialect } from "../helpers/markdownFuzzDocument.js" */
/** @import { MdastNode } from "../helpers/markdownMdast.js" */
/** @typedef {Awaited<ReturnType<typeof loadMarkdownReference>>} MarkdownReference */

const SEEDS = seedsFrom("MARKDOWN_FUZZ_SEED", [1, 2, 3, 4, 5, 6, 7, 8]);
const INPUTS_PER_SEED = countFrom("MARKDOWN_FUZZ_INPUTS", 100);
const FINDINGS_PER_SEED = countFrom("MARKDOWN_FUZZ_FINDINGS", 3);
// Grows with the inputs, for a long search.
const SEED_TIMEOUT = Math.max(300000, INPUTS_PER_SEED * 1000);
/** @type {readonly Dialect[]} */
const DIALECTS = ["commonmark", "gfm"];
const COMMONMARK = { dialect: /** @type {const} */ ("commonmark") };
/** @type {readonly ("minify" | "beautify" | "copy")[]} */
const MODES = ["minify", "beautify", "copy"];

/**
 * @param {string} url a destination
 * @returns {string} it with what a renderer percent-encodes decoded
 */
const decodeUrl = (url) => {
	try {
		return decodeURI(url);
	} catch (_err) {
		return url;
	}
};

/**
 * Sets aside what the parsers only spell apart: line endings, an encoded URL,
 * and whether the newline after a hard break is text.
 * @param {MdastNode} node a semantic node
 * @returns {MdastNode} the node to compare
 */
const comparable = (node) => {
	const out = { ...node };
	if (typeof out.value === "string") {
		out.value = out.value.replace(/\r\n?/g, "\n");
	}
	if (typeof out.alt === "string") out.alt = out.alt.replace(/\r\n?/g, "\n");
	if (typeof out.url === "string") out.url = decodeUrl(out.url);
	if (out.children) {
		/** @type {MdastNode[]} */
		const children = [];
		for (const given of out.children) {
			const child = comparable(given);
			const previous = children[children.length - 1];
			if (previous && previous.type === "break" && child.type === "text") {
				child.value = (child.value || "").replace(/^\n/, "");
				if (child.value === "") continue;
			}
			children.push(child);
		}
		out.children = children;
	}
	return out;
};

/**
 * What micromark and commonmark.js both read or render apart from webpack.
 * Where the two disagree on a document, neither is a measure of its tree.
 * @param {MarkdownReference} reference micromark
 * @param {string} source a CommonMark document
 * @returns {Broken[]} what they agree webpack breaks
 */
const referenceFindings = (reference, source) => {
	/** @type {Broken[]} */
	const out = [];
	const tree = comparable(parseCommonmark(source));
	const micromark = semanticTree(
		/** @type {MdastNode} */ (reference.parse(source, COMMONMARK))
	);
	if (mdastFirstDiff(comparable(micromark), tree) === null) {
		const what = mdastFirstDiff(
			comparable(semanticTree(toMdast(source, COMMONMARK))),
			tree
		);
		if (what !== null) {
			out.push({ relation: "tree", preset: "parse", what });
		}
	}
	const html = normalizeHtml(renderCommonmark(source));
	const micromarkHtml = reference.render(source, COMMONMARK);
	for (const mode of MODES) {
		const printed = printerFor({ ...COMMONMARK, mode })(source);
		const again = normalizeHtml(renderCommonmark(printed));
		if (
			again === html ||
			reference.render(printed, COMMONMARK) === micromarkHtml
		) {
			continue;
		}
		out.push({
			relation: "html",
			preset: mode,
			what: `printed: ${JSON.stringify(printed)}\nsource renders: ${JSON.stringify(
				html
			)}\nprint renders: ${JSON.stringify(again)}`
		});
	}
	return out;
};

describe("Markdown fuzzer", () => {
	it("should write the same documents for the same seed", () => {
		const first = createMarkdownDocumentGenerator(1, createRandom);
		const again = createMarkdownDocumentGenerator(1, createRandom);
		for (const dialect of DIALECTS) expect(again(dialect)).toBe(first(dialect));
	});

	for (const dialect of DIALECTS) {
		for (const seed of SEEDS) {
			it(
				`should keep what each ${dialect} document means: seed ${seed}`,
				async () => {
					const reference = await loadMarkdownReference();
					const next = createMarkdownDocumentGenerator(seed, createRandom);
					const invariants = invariantsFor({ dialect });
					/**
					 * @param {string} source a document
					 * @returns {Broken[]} every relation it breaks
					 */
					const brokenBy = (source) => [
						...(dialect === "commonmark"
							? referenceFindings(reference, source)
							: []),
						...invariantFindings(invariants, [["fuzz", source]]).map(
							({ preset, report }) => ({
								relation: report.relation,
								preset,
								what: `${report.what}\n${report.repro}`
							})
						)
					];
					expect(
						await searchFindings(
							`Seed ${seed} (${dialect})`,
							() => next(dialect),
							brokenBy,
							{ sources: INPUTS_PER_SEED, findings: FINDINGS_PER_SEED }
						)
					).toEqual([]);
				},
				SEED_TIMEOUT
			);
		}
	}
});
