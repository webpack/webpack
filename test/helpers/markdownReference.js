"use strict";

const fs = require("fs");
const path = require("path");

/** @import { MarkdownParseOptions } from "../../lib/markdown/syntax-parser.js" */
/** @import { DefaultTreeAdapterTypes } from "parse5" */
/** @import { MarkdownCorpusCase } from "./markdownCorpus.js" */
/** @import { MdastNode } from "./markdownMdast.js" */
/** @typedef {{ tree: MdastNode, html: string, difference: string | null }} MarkdownComparison */

/** @type {{ cases: { issue: number, name: string, fixture?: string, verifiedPrints?: string[] }[] }} */
const issueAudit = require("../fixtures/markdown/_shared/micromark-issues.json");
const {
	parseCommonmark,
	renderCommonmark,
	semanticTree
} = require("./markdownCommonmark");
const { mdastFirstDiff } = require("./markdownMdast");
const { requireEsmPackage } = require("./requireEsmPackage");

/** @type {Set<string>} */
const independentInputs = new Set();
for (const entry of issueAudit.cases) {
	if (![162, 241, 245, 266].includes(entry.issue)) continue;
	const file = path.join(
		__dirname,
		"../fixtures/markdown",
		entry.fixture || `_shared/micromark-issues/${entry.name}`,
		"index.md"
	);
	independentInputs.add(fs.readFileSync(file, "utf8"));
	for (const printed of entry.verifiedPrints || []) {
		independentInputs.add(printed);
	}
}
// micromark loses the blank line an unclosed fence keeps at its item's end.
independentInputs.add(
	fs.readFileSync(
		path.join(
			__dirname,
			"../fixtures/markdown/parser-item-unclosed-fence-blank-lines/index.md"
		),
		"utf8"
	)
);
// That fixture beautified, so both sides come from one reference.
independentInputs.add("- ```\n  #\n  \n  ```\n- b");

/**
 * @param {import("mdast").Nodes} node a reference node
 * @returns {boolean} whether a definition could affect a later block
 */
const hasDefinition = (node) =>
	node.type === "definition" ||
	node.type === "footnoteDefinition" ||
	("children" in node && node.children.some(hasDefinition));

/**
 * @param {import("mdast").Nodes} node a reference node
 * @returns {boolean} whether a prefix contains raw HTML
 */
const hasHtml = (node) =>
	node.type === "html" || ("children" in node && node.children.some(hasHtml));

/**
 * @param {string} url a decoded destination
 * @returns {string} it percent-encoded as commonmark.js stores one
 */
const encodeDestination = (url) =>
	url
		.replace(/\p{Surrogate}/gu, "\uFFFD")
		.split(/(%[0-9a-f]{2})/i)
		.map((part, i) => (i % 2 === 1 ? part : encodeURI(part)))
		.join("");

/**
 * @param {MdastNode} node a semantic node
 * @returns {MdastNode} it with the `\n` line endings and encoded destinations commonmark.js reads
 */
const asCommonmark = (node) => ({
	...node,
	url: node.url && encodeDestination(node.url),
	value: node.value && node.value.replace(/\r\n/g, "\n"),
	alt: node.alt && node.alt.replace(/\r\n/g, "\n"),
	title: node.title && node.title.replace(/\r\n/g, "\n"),
	children: node.children && node.children.map(asCommonmark)
});

/**
 * Join indented code micromark parts at the line that closed a list before it:
 * indented lines in a row are one block (CommonMark §4.4).
 * @param {import("mdast").Nodes[]} nodes reference siblings
 * @param {string} source the Markdown they were read from
 * @returns {import("mdast").Nodes[]} them with each such block whole
 */
const joinIndentedCode = (nodes, source) => {
	/** @type {import("mdast").Nodes[]} */
	const out = [];
	for (const node of nodes) {
		const before = out[out.length - 1];
		if (
			before !== undefined &&
			before.type === "code" &&
			node.type === "code" &&
			before.position !== undefined &&
			node.position !== undefined
		) {
			const end = /** @type {number} */ (before.position.end.offset);
			const start = /** @type {number} */ (node.position.start.offset);
			const lineEnding = source.slice(end, start);
			// Only indented code starts at whitespace; a fence starts at its marker.
			if (
				/^(?:\r\n?|\n)$/.test(lineEnding) &&
				/^[ \t]/.test(source.slice(before.position.start.offset)) &&
				/^[ \t]/.test(source.slice(start))
			) {
				out[out.length - 1] = {
					...before,
					value: `${before.value}${lineEnding}${node.value}`,
					position: { start: before.position.start, end: node.position.end }
				};
				continue;
			}
		}
		out.push(node);
	}
	return out;
};

/**
 * Read each code span again from its source, without the indent micromark keeps
 * at a continuation line. One a container's markers cut stays as it was read.
 * @param {import("mdast").Nodes} node a reference node
 * @param {string} source the Markdown it was read from
 * @returns {MdastNode} it with the code spans CommonMark describes
 */
const withoutCodeIndent = (node, source) => {
	/** @type {MdastNode} */
	const out = { ...node };
	if (node.type === "inlineCode" && node.position !== undefined) {
		const text = source
			.slice(node.position.start.offset, node.position.end.offset)
			.replace(/^`+|`+$/g, "")
			.replace(/(?:\r\n?|\n)[ \t]*/g, " ");
		if (text.replace(/\s/g, "") === node.value.replace(/\s/g, "")) {
			out.value = /^ .*[^ ].* $/.test(text) ? text.slice(1, -1) : text;
		}
	}
	if ("children" in node) {
		out.children = joinIndentedCode(node.children, source).map((child) =>
			withoutCodeIndent(child, source)
		);
	}
	return out;
};

/**
 * Normalize physical line endings and remove one formatting newline at the root.
 * @param {string} html rendered HTML
 * @returns {string} HTML with consistent line endings
 */
const normalizeHtml = (html) => {
	const normalized = html.replace(/\r\n?/g, "\n");
	if (!normalized.endsWith("\n")) return normalized;

	const fragment = requireEsmPackage("parse5").parseFragment(normalized);

	const last = fragment.childNodes[fragment.childNodes.length - 1];
	return last !== undefined &&
		last.nodeName === "#text" &&
		"value" in last &&
		/^[\t\n\f ]*$/.test(last.value)
		? normalized.slice(0, -1)
		: normalized;
};

/**
 * Load the ESM reference packages once for a Markdown suite.
 * @returns {Promise<{ parse: (source: string, options: MarkdownParseOptions) => import("mdast").Root, parserDifference: (source: string, actual: MdastNode, options: MarkdownParseOptions) => string | null, compare: (source: string, actual: MdastNode, options: MarkdownParseOptions) => MarkdownComparison, render: (source: string, options: MarkdownParseOptions) => string, renderProfile: (source: string, options: MarkdownParseOptions) => string, renderPublished: (testCase: MarkdownCorpusCase) => string, canonicalHtml: (source: string) => string, confirms: (source: string, actual: MdastNode, options: MarkdownParseOptions) => boolean, rendersAlike: (source: string, code: string, options: MarkdownParseOptions) => boolean }>} the reference parsers and renderer
 */
const loadMarkdownReference = async () => {
	// One at a time: Jest fails to link a module two parallel imports share.
	const [
		mdast,
		micromark,
		gfmSyntax,
		gfmTree,
		matterSyntax,
		matterTree,
		html,
		autolink,
		strikethrough,
		table,
		tagfilter,
		task
	] = [
		await import("mdast-util-from-markdown"),
		await import("micromark"),
		await import("micromark-extension-gfm"),
		await import("mdast-util-gfm"),
		await import("micromark-extension-frontmatter"),
		await import("mdast-util-frontmatter"),
		requireEsmPackage("parse5"),
		await import("micromark-extension-gfm-autolink-literal"),
		await import("micromark-extension-gfm-strikethrough"),
		await import("micromark-extension-gfm-table"),
		await import("micromark-extension-gfm-tagfilter"),
		await import("micromark-extension-gfm-task-list-item")
	];
	/**
	 * @param {MarkdownParseOptions} options fixture options
	 * @returns {import("micromark-util-types").Extension[]} syntax extensions
	 */
	const extensions = (options) => {
		const matters = options.frontmatter === true ? "yaml" : options.frontmatter;
		return [
			...(options.dialect === "gfm" ? [gfmSyntax.gfm()] : []),
			...(matters ? [matterSyntax.frontmatter(matters)] : [])
		];
	};
	/**
	 * Keep micromark's tokens authoritative for GFM autolink trees.
	 * @returns {import("mdast-util-from-markdown").Extension[]} GFM extensions without a second pass over decoded text
	 */
	const gfmTreeExtensions = () =>
		gfmTree
			.gfmFromMarkdown()
			.map((extension) =>
				extension.enter !== undefined &&
				extension.enter !== null &&
				extension.enter.literalAutolink !== undefined
					? { ...extension, transforms: [] }
					: extension
			);
	/**
	 * @param {string} source Markdown
	 * @param {MarkdownParseOptions} options fixture options
	 * @param {boolean=} linksText whether mdast's second pass links addresses left in text
	 * @returns {import("mdast").Root} reference tree, unmodified without that pass
	 */
	const parse = (source, options, linksText = false) => {
		const matters = options.frontmatter === true ? "yaml" : options.frontmatter;
		return mdast.fromMarkdown(source, {
			extensions: extensions(options),
			mdastExtensions: [
				...(options.dialect === "gfm"
					? [linksText ? gfmTree.gfmFromMarkdown() : gfmTreeExtensions()]
					: []),
				...(matters ? [matterTree.frontmatterFromMarkdown(matters)] : [])
			]
		});
	};
	/**
	 * @param {string} source Markdown
	 * @param {MarkdownParseOptions} options fixture options
	 * @returns {string} unmodified reference HTML
	 */
	const render = (source, options) => {
		const matters = options.frontmatter === true ? "yaml" : options.frontmatter;
		return normalizeHtml(
			micromark.micromark(source, {
				// Retain raw HTML and URLs so the reference cannot hide lost content.
				allowDangerousHtml: true,
				allowDangerousProtocol: true,
				defaultLineEnding: "\n",
				extensions: extensions(options),
				htmlExtensions: [
					...(options.dialect === "gfm" ? [gfmSyntax.gfmHtml()] : []),
					...(matters ? [matterSyntax.frontmatterHtml(matters)] : [])
				]
			})
		);
	};
	/**
	 * Use the same exact regression profiles for tree and browser comparisons.
	 * @param {string} source Markdown
	 * @param {MarkdownParseOptions} options fixture options
	 * @returns {string} independently rendered HTML for registered regressions
	 */
	const renderProfile = (source, options) =>
		independentInputs.has(source)
			? normalizeHtml(renderCommonmark(source))
			: render(source, options);
	/**
	 * WORKAROUND(micromark): old interruption state crosses new containers after
	 * paragraphs and indented code. This test-only profile proves full trees and
	 * exact HTML with independent prefix and suffix references.
	 * Upstream issues: https://github.com/micromark/micromark/issues/252 and
	 * https://github.com/micromark/micromark/issues/272.
	 * Pending fixes: https://github.com/micromark/micromark/pull/253 and
	 * https://github.com/micromark/micromark/pull/273.
	 * Remove once raw paragraph and indented-code regression checks pass.
	 * @param {string} source Markdown
	 * @param {MdastNode} actual native semantic tree
	 * @param {MarkdownParseOptions} options fixture options
	 * @returns {MarkdownComparison} one exact tree and HTML profile
	 */
	const compare = (source, actual, options) => {
		// Exact regression inputs use an independent oracle for known micromark defects.
		if (independentInputs.has(source)) {
			const tree = parseCommonmark(source);
			return {
				tree,
				html: renderProfile(source, options),
				difference: mdastFirstDiff(semanticTree(actual), tree)
			};
		}
		const expected = parse(source, options);
		const difference = mdastFirstDiff(actual, expected);
		const raw = { tree: expected, html: render(source, options), difference };
		if (
			difference === null ||
			actual.children === undefined ||
			options.frontmatter ||
			expected.children.some(hasDefinition)
		) {
			return raw;
		}
		for (let i = 0; i + 1 < expected.children.length; i++) {
			if (i >= actual.children.length) return raw;
			const node = expected.children[i];
			if (mdastFirstDiff(actual.children[i], node) !== null || hasHtml(node)) {
				break;
			}
			if (node.position === undefined) continue;
			const start = node.position.start.offset;
			const offset = node.position.end.offset;
			if (
				start === undefined ||
				offset === undefined ||
				!(
					node.type === "paragraph" ||
					(node.type === "code" &&
						/^(?: {4}| {0,3}\t)/.test(source.slice(start)))
				)
			) {
				continue;
			}
			const suffix = source.slice(offset);
			if (
				!/^(?:[ \t]*(?:\r\n|\n|\r(?!\n)))* {0,3}(?:>|(?:[*+-]|\d{1,9}[.)])(?=[ \t\r\n]|$))/.test(
					suffix
				)
			) {
				continue;
			}
			const independent = parse(suffix, options);
			if (independent.children.some(hasDefinition)) {
				continue;
			}
			const prefix = source.slice(0, offset);
			if (
				mdastFirstDiff(
					{ type: "root", children: expected.children.slice(0, i + 1) },
					parse(prefix, options)
				) !== null
			) {
				continue;
			}
			/** @type {import("mdast").Root} */
			const tree = {
				type: "root",
				children: [
					...expected.children.slice(0, i + 1),
					...independent.children
				]
			};
			if (mdastFirstDiff(actual, tree) === null) {
				return {
					tree,
					html: `${render(prefix, options)}\n${render(suffix, options)}`,
					difference: null
				};
			}
		}
		return raw;
	};
	/**
	 * Canonicalize attributes and table layout whitespace, keeping text exact.
	 * @param {DefaultTreeAdapterTypes.Node} node an HTML fragment node
	 * @returns {void}
	 */
	const normalizeTree = (node) => {
		if ("tagName" in node) {
			node.attrs.sort((a, b) => {
				const left = `${a.namespace || ""}:${a.prefix || ""}:${a.name}`;
				const right = `${b.namespace || ""}:${b.prefix || ""}:${b.name}`;
				return left < right ? -1 : left > right ? 1 : 0;
			});
			if (/^(?:table|thead|tbody|tfoot|tr)$/.test(node.tagName)) {
				node.childNodes = node.childNodes.filter(
					(child) => !("value" in child && /^[\t\r\n ]*$/.test(child.value))
				);
			}
		}
		if ("childNodes" in node) {
			for (const child of node.childNodes) normalizeTree(child);
		}
		if ("content" in node) normalizeTree(node.content);
	};
	/**
	 * @param {MdastNode} node a tree
	 * @returns {string[]} the target of every link in it
	 */
	const linkUrls = (node) => {
		/** @type {string[]} */
		const urls = [];
		if (node.type === "link" && node.url !== undefined) urls.push(node.url);
		if ("children" in node && node.children !== undefined) {
			for (const child of node.children) urls.push(...linkUrls(child));
		}
		return urls;
	};
	/**
	 * @param {MdastNode} node a tree
	 * @returns {string[]} the text of every code span, code block and HTML node in it
	 */
	const literalValues = (node) => {
		/** @type {string[]} */
		const values = [];
		if (/^(?:code|html|inlineCode)$/.test(node.type)) {
			values.push(String(node.value));
		}
		if ("children" in node && node.children !== undefined) {
			for (const child of node.children) values.push(...literalValues(child));
		}
		return values;
	};
	/**
	 * @param {string} source Markdown
	 * @param {string[]} urls link targets without mdast's second pass
	 * @param {string[]} linked link targets with it
	 * @returns {boolean} whether it adds only emails the source spells after a `[`
	 */
	const addsBracketEmailsOnly = (source, urls, linked) => {
		const known = [...urls];
		const afterBracket = source.slice(source.indexOf("[") + 1);
		return (
			source.includes("[") &&
			linked.every((url) => {
				const index = known.indexOf(url);
				if (index !== -1) {
					known.splice(index, 1);
					return true;
				}
				return (
					url.startsWith("mailto:") &&
					afterBracket.includes(url.slice("mailto:".length))
				);
			})
		);
	};
	/**
	 * @param {string} source Markdown
	 * @param {MarkdownParseOptions} options fixture options
	 * @returns {boolean} whether it holds no syntax commonmark.js lacks
	 */
	const isCommonmark = (source, options) =>
		!options.frontmatter &&
		(options.dialect !== "gfm" ||
			mdastFirstDiff(
				parse(source, options),
				parse(source, { ...options, dialect: "commonmark" })
			) === null);
	return {
		parse,
		compare,
		render,
		renderProfile,
		/**
		 * @param {string} source Markdown
		 * @param {string} code its print
		 * @param {MarkdownParseOptions} options fixture options
		 * @returns {boolean} whether commonmark.js can judge both and renders them alike
		 */
		rendersAlike: (source, code, options) =>
			isCommonmark(source, options) &&
			isCommonmark(code, options) &&
			normalizeHtml(renderCommonmark(source)) ===
				normalizeHtml(renderCommonmark(code)),
		/**
		 * @param {string} source Markdown
		 * @param {MdastNode} actual native semantic tree
		 * @param {MarkdownParseOptions} options fixture options
		 * @returns {boolean} whether commonmark.js reads it so too, or, for GFM syntax it cannot judge, micromark does but for a code span's continuation indent, an indented code block it parts after a list, an email after an open `[` and a shortcut reference before a `[` that opens no label
		 */
		confirms: (source, actual, options) => {
			if (
				isCommonmark(source, options) &&
				mdastFirstDiff(
					asCommonmark(semanticTree(actual)),
					parseCommonmark(source)
				) === null
			) {
				return true;
			}
			if (options.dialect !== "gfm") return false;
			// micromark keeps a continuation line's indent in a code span (#266), and
			// an email after an open `[` as text, which cmark-gfm links.
			const tree = parse(source, options);
			const linked = parse(source, options, true);
			// A label holds no `[` (§6.3), so `[foo][ref[]` is a shortcut reference and
			// text, as in cmark-gfm; an escape there has micromark read it so.
			const parted = source.replace(/\](?=\[(?:[^\\[\]]|\\[\s\S])*\[)/g, "]\\");
			const partedTree = parse(parted, options);
			return (
				mdastFirstDiff(actual, withoutCodeIndent(tree, source)) === null ||
				(parted !== source &&
					// Code and HTML hold the escape as written, so there it changes them.
					literalValues(partedTree).join("\0") ===
						literalValues(tree).join("\0") &&
					mdastFirstDiff(actual, withoutCodeIndent(partedTree, parted)) ===
						null) ||
				(addsBracketEmailsOnly(source, linkUrls(tree), linkUrls(linked)) &&
					mdastFirstDiff(actual, withoutCodeIndent(linked, source)) === null)
			);
		},
		/**
		 * @param {string} source Markdown
		 * @param {MdastNode} actual native semantic tree
		 * @param {MarkdownParseOptions} options fixture options
		 * @returns {string | null} an unexplained parser difference
		 */
		parserDifference: (source, actual, options) =>
			compare(source, actual, options).difference,
		/**
		 * Render with the upstream example's individually enabled extensions.
		 * @param {MarkdownCorpusCase} testCase one published example
		 * @returns {string} current micromark HTML for that extension profile
		 */
		renderPublished: (testCase) => {
			/** @type {import("micromark-util-types").Extension[]} */
			const syntax = [];
			/** @type {import("micromark-util-types").HtmlExtension[]} */
			const renderers = [];
			for (const extension of testCase.extensions) {
				if (extension === "autolink") {
					syntax.push(autolink.gfmAutolinkLiteral());
					renderers.push(autolink.gfmAutolinkLiteralHtml());
				} else if (extension === "strikethrough") {
					syntax.push(strikethrough.gfmStrikethrough());
					renderers.push(strikethrough.gfmStrikethroughHtml());
				} else if (extension === "table") {
					syntax.push(table.gfmTable());
					renderers.push(table.gfmTableHtml());
				} else if (extension === "tagfilter") {
					renderers.push(tagfilter.gfmTagfilterHtml());
				} else if (extension === "disabled") {
					// Both upstream-disabled examples describe task-list checkboxes.
					syntax.push(task.gfmTaskListItem());
					renderers.push(task.gfmTaskListItemHtml());
				} else {
					throw new Error(`Unknown Markdown corpus extension: ${extension}`);
				}
			}
			return normalizeHtml(
				micromark.micromark(testCase.markdown, {
					allowDangerousHtml: true,
					allowDangerousProtocol: true,
					defaultLineEnding: "\n",
					extensions: syntax,
					htmlExtensions: renderers
				})
			);
		},
		/**
		 * @param {string} source rendered HTML
		 * @returns {string} a stable fragment serialization
		 */
		canonicalHtml: (source) => {
			const fragment = html.parseFragment(normalizeHtml(source));
			normalizeTree(fragment);
			return html.serialize(fragment);
		}
	};
};

module.exports = { loadMarkdownReference, normalizeHtml };
