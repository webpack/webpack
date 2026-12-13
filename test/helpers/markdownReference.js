"use strict";

/** @import { MarkdownParseOptions } from "../../lib/markdown/syntax-parser.js" */
/** @import { DefaultTreeAdapterTypes } from "parse5" */

/**
 * Ignore only the printer's physical line endings and document terminator.
 * @param {string} html rendered HTML
 * @returns {string} HTML with consistent line endings
 */
const normalizeHtml = (html) => html.replace(/\r\n?/g, "\n").replace(/\n$/, "");

/**
 * Load the ESM reference packages once for a Markdown suite.
 * @returns {Promise<{ parse: (source: string, options: MarkdownParseOptions) => import("mdast").Root, render: (source: string, options: MarkdownParseOptions) => string, canonicalHtml: (source: string) => string }>} the reference parsers and renderer
 */
const loadMarkdownReference = async () => {
	const [mdast, micromark, gfmSyntax, gfmTree, matterSyntax, matterTree, html] =
		await Promise.all([
			import("mdast-util-from-markdown"),
			import("micromark"),
			import("micromark-extension-gfm"),
			import("mdast-util-gfm"),
			import("micromark-extension-frontmatter"),
			import("mdast-util-frontmatter"),
			import("parse5")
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
					...(options.dialect === "gfm" ? [gfmTree.gfmFromMarkdown()] : []),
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
