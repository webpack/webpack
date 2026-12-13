"use strict";

/** @import { MarkdownParseOptions } from "../../lib/markdown/syntax-parser.js" */
/** @import { DefaultTreeAdapterTypes } from "parse5" */
/** @import { MarkdownCorpusCase } from "./markdownCorpus.js" */

/**
 * Ignore only the printer's physical line endings and document terminator.
 * @param {string} html rendered HTML
 * @returns {string} HTML with consistent line endings
 */
const normalizeHtml = (html) => html.replace(/\r\n?/g, "\n").replace(/\n$/, "");

/**
 * Load the ESM reference packages once for a Markdown suite.
 * @returns {Promise<{ parse: (source: string, options: MarkdownParseOptions) => import("mdast").Root, render: (source: string, options: MarkdownParseOptions) => string, renderPublished: (testCase: MarkdownCorpusCase) => string, canonicalHtml: (source: string) => string }>} the reference parsers and renderer
 */
const loadMarkdownReference = async () => {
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
	] = await Promise.all([
		import("mdast-util-from-markdown"),
		import("micromark"),
		import("micromark-extension-gfm"),
		import("mdast-util-gfm"),
		import("micromark-extension-frontmatter"),
		import("mdast-util-frontmatter"),
		import("parse5"),
		import("micromark-extension-gfm-autolink-literal"),
		import("micromark-extension-gfm-strikethrough"),
		import("micromark-extension-gfm-table"),
		import("micromark-extension-gfm-tagfilter"),
		import("micromark-extension-gfm-task-list-item")
	]);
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
	return {
		/**
		 * @param {string} source Markdown
		 * @param {MarkdownParseOptions} options fixture options
		 * @returns {import("mdast").Root} reference tree
		 */
		parse: (source, options) => {
			const matters =
				options.frontmatter === true ? "yaml" : options.frontmatter;
			return mdast.fromMarkdown(source, {
				extensions: extensions(options),
				mdastExtensions: [
					...(options.dialect === "gfm" ? [gfmTreeExtensions()] : []),
					...(matters ? [matterTree.frontmatterFromMarkdown(matters)] : [])
				]
			});
		},
		/**
		 * @param {string} source Markdown
		 * @param {MarkdownParseOptions} options fixture options
		 * @returns {string} rendered HTML
		 */
		render: (source, options) => {
			const matters =
				options.frontmatter === true ? "yaml" : options.frontmatter;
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
		},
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
