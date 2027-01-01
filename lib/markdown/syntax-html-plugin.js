/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { Flag, NodeType, Part } = require("./syntax-core");

/** @import { MarkdownPath, MarkdownPrinterPlugin, Node, PrintContext } from "./syntax-parser.js" */

/** @typedef {{ definitions: Map<string, Node>, footnotes: Map<string, Node> }} Definitions the first definition of each label */
/** @typedef {{ id: string, node: Node, index: number, calls: string[], next: number }} Footnote a called footnote: its place in the list, the id of each call and the last number one took */
/** @typedef {{ byLabel: Map<string, string>, taken: Set<string> }} FootnoteIds the id of each defined footnote, no two alike */
/** @typedef {(string | Node)[]} Parts HTML, nodes still to print and the markers below, in document order */
/**
 * @typedef {object} HtmlRun
 * @property {MarkdownPath} path the path of the finished walk
 * @property {boolean} gfm whether the tree was read as GFM
 * @property {boolean} breaks whether line breaks separate the blocks
 * @property {Definitions | undefined} defined what the document defines, once a reference asks for it
 * @property {FootnoteIds | undefined} ids the footnotes' ids, once one is called
 * @property {Map<string, Footnote>} called the footnotes called so far, in order
 */

// Markers among the parts, no node's id: where a line starts if breaks are
// printed, and where one starts in any mode, as a space or raw HTML needs it.
const LINE = 0;
const HARD_LINE = -1;
// Where the links back to a footnote's calls go, known once every body printed.
const BACK_LINKS = -2;

// What names a footnote's anchors, so they cannot take over a page's own ids.
const CLOBBER_PREFIX = "user-content-";

/** @type {{ [character: string]: string }} */
const ESCAPES = { '"': "&quot;", "&": "&amp;", "<": "&lt;", ">": "&gt;" };

/**
 * @param {string} text text, or an attribute's value
 * @returns {string} it, escaped for either place
 */
const escapeHtml = (text) =>
	text.replace(/["&<>]/g, (character) => ESCAPES[character]);

/**
 * Percent-encode what a URL cannot hold, leaving the sequences already encoded.
 * @param {string} url a decoded destination
 * @returns {string} an attribute's value
 */
const urlToHtml = (url) =>
	escapeHtml(
		url.replace(
			/%[0-9A-Za-z]{2}|[\uD800-\uDBFF][\uDC00-\uDFFF]|[^!#$&'()*+,\-./0-9:;=?@A-Z_a-z~]/g,
			(match) =>
				match.length === 3
					? match
					: /^[\uD800-\uDFFF]$/.test(match)
						? "%EF%BF%BD"
						: encodeURIComponent(match)
		)
	);

/**
 * Leave as text the tags GFM's "Disallowed Raw HTML" section names.
 * @param {string} html raw HTML
 * @returns {string} it, without those tags
 */
const filterTags = (html) =>
	html.replace(
		/<(?=\/?(?:iframe|noembed|noframes|plaintext|script|style|textarea|title|xmp)[\t\n\f\r />])/gi,
		"&lt;"
	);

/**
 * Visit a node and all below it in document order, off a stack of its own.
 * @param {MarkdownPath} path the path
 * @param {Node} root where to start
 * @param {(node: Node, type: number) => void} visit called for each node
 * @returns {void}
 */
const walk = (path, root, visit) => {
	const stack = [root];
	/** @type {Node | undefined} */
	let node;
	while ((node = stack.pop()) !== undefined) {
		visit(node, path.type(node));
		for (let i = path.childCount(node) - 1; i >= 0; i--) {
			stack.push(path.child(i, node));
		}
	}
};

/**
 * @param {HtmlRun} run the run
 * @returns {Definitions} what the document defines, read on the first call
 */
const definitionsOf = (run) => {
	if (run.defined === undefined) {
		const { path } = run;
		/** @type {Definitions} */
		const defined = { definitions: new Map(), footnotes: new Map() };
		walk(path, path.node, (node, type) => {
			if (
				type !== NodeType.Definition &&
				type !== NodeType.FootnoteDefinition
			) {
				return;
			}
			const found =
				type === NodeType.Definition ? defined.definitions : defined.footnotes;
			const label = path.name(node);
			if (!found.has(label)) found.set(label, node);
		});
		run.defined = defined;
	}
	return run.defined;
};

/**
 * @param {MarkdownPath} path the path
 * @param {Node} source the link, image or definition that holds the title
 * @returns {string} its `title` attribute, or `""`
 */
const titleAttribute = (path, source) => {
	const title = path.textOf(Part.title, source);
	return title ? ` title="${escapeHtml(title)}"` : "";
};

/**
 * @param {MarkdownPath} path the path
 * @param {Node} source the link or definition that holds the destination
 * @returns {string} it, with the scheme that `<user@host>` leaves out
 */
const linkUrl = (path, source) => {
	const url = path.textOf(Part.url, source) || "";
	const start = path.startOf(Part.url, source);
	// An edited destination lies past the node, and names its own scheme.
	return url !== "" &&
		path.flag(Flag.email, source) &&
		start !== -1 &&
		start < path.end(source)
		? `mailto:${url}`
		: url;
};

/**
 * @param {MarkdownPath} path the path
 * @param {Node} source the image or definition that holds the destination
 * @param {Node} image the image
 * @returns {string} the image's tag
 */
const imageTag = (path, source, image) => {
	let alt = "";
	walk(path, image, (node, type) => {
		if (
			type === NodeType.Text ||
			type === NodeType.InlineCode ||
			type === NodeType.Html
		) {
			alt += path.value(node);
		} else if (type === NodeType.Break) {
			alt += "\n";
		}
	});
	const url = path.textOf(Part.url, source) || "";
	return `<img src="${urlToHtml(url)}" alt="${escapeHtml(
		alt
	)}"${titleAttribute(path, source)} />`;
};

/**
 * @param {HtmlRun} run the run
 * @returns {FootnoteIds} the footnotes' ids, given on the first call
 */
const footnoteIdsOf = (run) => {
	if (run.ids === undefined) {
		/** @type {FootnoteIds} */
		const ids = { byLabel: new Map(), taken: new Set() };
		for (const label of definitionsOf(run).footnotes.keys()) {
			// Two labels may encode alike, as `a"b` and `a%22b` do.
			const base = urlToHtml(label);
			let id = base;
			for (let i = 2; ids.taken.has(id); i++) id = `${base}-${i}`;
			ids.taken.add(id);
			ids.byLabel.set(label, id);
		}
		run.ids = ids;
	}
	return run.ids;
};

/**
 * @param {HtmlRun} run the run
 * @param {Node} reference a footnote's reference
 * @returns {string} the call
 */
const footnoteCall = (run, reference) => {
	const { path, called } = run;
	const label = path.name(reference);
	let footnote = called.get(label);
	if (footnote === undefined) {
		const node = definitionsOf(run).footnotes.get(label);
		// A visitor took the definition out.
		if (node === undefined) {
			return escapeHtml(`[^${path.value(reference)}]`);
		}
		const id = /** @type {string} */ (footnoteIdsOf(run).byLabel.get(label));
		footnote = { id, node, index: called.size + 1, calls: [], next: 1 };
		called.set(label, footnote);
	}
	const { id, index, calls } = footnote;
	// A later call is numbered past what another footnote is named, as `x-2` is.
	let call = id;
	if (calls.length > 0) {
		const { taken } = footnoteIdsOf(run);
		do {
			call = `${id}-${++footnote.next}`;
		} while (taken.has(call));
	}
	calls.push(call);
	return `<sup><a href="#${CLOBBER_PREFIX}fn-${id}" id="${CLOBBER_PREFIX}fnref-${call}" data-footnote-ref="" aria-describedby="footnote-label">${index}</a></sup>`;
};

/**
 * @param {MarkdownPath} path the path
 * @param {Node} container a node holding blocks
 * @returns {Node[]} the blocks that print where they stand
 */
const printedBlocks = (path, container) =>
	path.children(container).filter((node) => {
		const type = path.type(node);
		return (
			type !== NodeType.Definition &&
			type !== NodeType.FootnoteDefinition &&
			type !== NodeType.Frontmatter
		);
	});

/**
 * @param {MarkdownPath} path the path
 * @param {Node} block a block
 * @param {Parts} parts where it goes, on a line of its own
 * @returns {void}
 */
const addBlock = (path, block, parts) => {
	const type = path.type(block);
	// Raw HTML, and the text sanitizing leaves in its place, bring no tag of ours.
	if (type === NodeType.Html || type === NodeType.Text) {
		parts.push(HARD_LINE, block, HARD_LINE);
	} else {
		parts.push(LINE, block);
	}
};

/**
 * @param {MarkdownPath} path the path
 * @param {Node} container a node holding blocks
 * @returns {Parts} its blocks
 */
const blockParts = (path, container) => {
	/** @type {Parts} */
	const parts = [];
	for (const block of printedBlocks(path, container)) {
		addBlock(path, block, parts);
	}
	return parts;
};

/**
 * Add a node's children one by one, as the arguments of one call have a limit.
 * @param {MarkdownPath} path the path
 * @param {Node} node a node holding inlines
 * @param {Parts} parts where they go
 * @returns {void}
 */
const addChildren = (path, node, parts) => {
	for (const child of path.children(node)) parts.push(child);
};

/**
 * @param {MarkdownPath} path the path
 * @param {Node} definition a footnote's definition
 * @returns {Parts} its blocks, the links back at the end of a last paragraph or after any other block
 */
const footnoteParts = (path, definition) => {
	/** @type {Parts} */
	const parts = [];
	const blocks = printedBlocks(path, definition);
	const last = blocks.length - 1;
	const inside = last >= 0 && path.type(blocks[last]) === NodeType.Paragraph;
	for (let i = 0; i < (inside ? last : blocks.length); i++) {
		addBlock(path, blocks[i], parts);
	}
	if (inside) {
		parts.push(LINE, "<p>");
		addChildren(path, blocks[last], parts);
		parts.push(" ", BACK_LINKS, "</p>");
	} else {
		parts.push(LINE, BACK_LINKS);
	}
	return parts;
};

/**
 * @param {MarkdownPath} path the path
 * @param {Node} item a list item
 * @param {boolean} tight whether its paragraphs print without their tags
 * @param {Parts} parts where it goes
 * @returns {void}
 */
const addListItem = (path, item, tight, parts) => {
	const checked = path.checked(item);
	let checkbox =
		checked === null
			? ""
			: `<input type="checkbox" disabled=""${checked ? ' checked=""' : ""} /> `;
	const blocks = printedBlocks(path, item);
	let bare = true;
	parts.push(LINE, "<li>");
	for (let i = 0; i < blocks.length; i++) {
		bare = tight && path.type(blocks[i]) === NodeType.Paragraph;
		if (bare) {
			if (i > 0) parts.push(HARD_LINE);
			parts.push(checkbox);
			addChildren(path, blocks[i], parts);
		} else if (checkbox !== "" && path.type(blocks[i]) === NodeType.Paragraph) {
			parts.push(LINE, "<p>", checkbox);
			addChildren(path, blocks[i], parts);
			parts.push("</p>");
		} else {
			parts.push(checkbox);
			addBlock(path, blocks[i], parts);
		}
		checkbox = "";
	}
	if (!bare) parts.push(LINE);
	parts.push(checkbox, "</li>");
};

/**
 * @param {MarkdownPath} path the path
 * @param {Node} table a table
 * @returns {Parts} its rows
 */
const tableParts = (path, table) => {
	const align = String(path.value(table)).split(",");
	/** @type {Parts} */
	const parts = ["<table>", LINE, "<thead>"];
	const rows = path.children(table);
	for (let i = 0; i < rows.length; i++) {
		const tag = i === 0 ? "th" : "td";
		if (i === 1) parts.push(LINE, "<tbody>");
		parts.push(LINE, "<tr>");
		const cells = path.children(rows[i]);
		for (let j = 0; j < cells.length; j++) {
			parts.push(LINE, align[j] ? `<${tag} align="${align[j]}">` : `<${tag}>`);
			addChildren(path, cells[j], parts);
			parts.push(`</${tag}>`);
		}
		parts.push(LINE, "</tr>");
		if (i === 0) parts.push(LINE, "</thead>");
	}
	if (rows.length > 1) parts.push(LINE, "</tbody>");
	parts.push(LINE, "</table>");
	return parts;
};

/**
 * @param {HtmlRun} run the run
 * @param {Node} node a node
 * @returns {Parts} its tags around its children
 */
const partsOf = (run, node) => {
	const { path } = run;
	switch (path.type(node)) {
		case NodeType.Paragraph:
			return ["<p>", ...path.children(node), "</p>"];
		case NodeType.Heading: {
			const tag = `h${path.value(node)}`;
			return [`<${tag}>`, ...path.children(node), `</${tag}>`];
		}
		case NodeType.ThematicBreak:
			return ["<hr />"];
		case NodeType.Blockquote:
			return ["<blockquote>", ...blockParts(path, node), LINE, "</blockquote>"];
		case NodeType.List: {
			const items = path.children(node);
			const tight =
				!path.flag(Flag.spread, node) &&
				items.every((item) => !path.flag(Flag.spread, item));
			const start = path.value(node);
			const ordered = path.flag(Flag.ordered, node);
			/** @type {Parts} */
			const parts = [
				ordered ? (start === 1 ? "<ol>" : `<ol start="${start}">`) : "<ul>"
			];
			for (const item of items) addListItem(path, item, tight, parts);
			parts.push(LINE, ordered ? "</ol>" : "</ul>");
			return parts;
		}
		case NodeType.Code: {
			const value = String(path.value(node));
			const lang = path.name(node);
			return [
				lang === ""
					? "<pre><code>"
					: `<pre><code class="language-${escapeHtml(lang)}">`,
				escapeHtml(value),
				value === "" || /[\r\n]$/.test(value) ? "" : "\n",
				"</code></pre>"
			];
		}
		case NodeType.Html: {
			const value = String(path.value(node));
			// An element it leaves open, such as `<pre>`, shows the breaks after it.
			run.breaks = true;
			return [run.gfm ? filterTags(value) : value];
		}
		case NodeType.Text:
			return [escapeHtml(String(path.value(node)))];
		case NodeType.InlineCode:
			return [`<code>${escapeHtml(String(path.value(node)))}</code>`];
		case NodeType.Break:
			return ["<br />\n"];
		case NodeType.Emphasis:
			return ["<em>", ...path.children(node), "</em>"];
		case NodeType.Strong:
			return ["<strong>", ...path.children(node), "</strong>"];
		case NodeType.Delete:
			return ["<del>", ...path.children(node), "</del>"];
		case NodeType.Image:
			return [imageTag(path, node, node)];
		case NodeType.ImageReference: {
			const source = definitionsOf(run).definitions.get(path.name(node));
			// A visitor took the definition out: the label is left, here and below.
			return source === undefined
				? path.children(node)
				: [imageTag(path, source, node)];
		}
		case NodeType.Link:
		case NodeType.LinkReference: {
			const source =
				path.type(node) === NodeType.Link
					? node
					: definitionsOf(run).definitions.get(path.name(node));
			if (source === undefined) return path.children(node);
			const url = urlToHtml(linkUrl(path, source));
			return [
				`<a href="${url}"${titleAttribute(path, source)}>`,
				...path.children(node),
				"</a>"
			];
		}
		case NodeType.FootnoteReference:
			return [footnoteCall(run, node)];
		case NodeType.Table:
			return tableParts(path, node);
		default:
			return [];
	}
};

/**
 * Print parts and all the nodes among them, off a stack as the walk does, so
 * how deep a document nests is bound by memory rather than by the call stack.
 * @param {HtmlRun} run the run
 * @param {Parts} parts the parts
 * @returns {string[]} their HTML, split where links back go
 */
const renderParts = (run, parts) => {
	/** @type {string[]} */
	const pieces = [];
	let out = "";
	let onNewLine = true;
	const stack = parts.reverse();
	/** @type {string | Node | undefined} */
	let part;
	while ((part = stack.pop()) !== undefined) {
		if (typeof part === "string") {
			if (part === "") continue;
			out += part;
			onNewLine = /[\r\n]$/.test(part.slice(-1));
		} else if (part === LINE || part === HARD_LINE) {
			// What ends the output needs no line after it.
			if (!onNewLine && stack.length > 0 && (run.breaks || part !== LINE)) {
				out += "\n";
				onNewLine = true;
			}
		} else if (part === BACK_LINKS) {
			pieces.push(out);
			out = "";
			onNewLine = false;
		} else {
			const inner = partsOf(run, part);
			for (let i = inner.length - 1; i >= 0; i--) stack.push(inner[i]);
		}
	}
	pieces.push(out);
	return pieces;
};

/**
 * Print the called footnotes. A body may call more, which join the list, so every
 * body prints before the links back to its calls are known.
 * @param {HtmlRun} run the run
 * @returns {string} their section
 */
const renderFootnotes = (run) => {
	const { path, called } = run;
	/** @type {string[][]} */
	const bodies = [];
	for (const { node } of called.values()) {
		bodies.push(renderParts(run, footnoteParts(path, node)));
	}
	const line = run.breaks ? "\n" : "";
	let out = `<section data-footnotes="" class="footnotes"><h2 id="footnote-label" class="sr-only">Footnotes</h2>${line}<ol>`;
	for (const { id, index, calls } of called.values()) {
		/** @type {string[]} */
		const links = [];
		for (let i = 1; i <= calls.length; i++) {
			const nth = i > 1 ? `-${i}` : "";
			links.push(
				`<a href="#${CLOBBER_PREFIX}fnref-${calls[i - 1]}" data-footnote-backref="" aria-label="Back to reference ${index}${nth}" class="data-footnote-backref">\u21A9${
					i > 1 ? `<sup>${i}</sup>` : ""
				}</a>`
			);
		}
		const [before, after] = bodies[index - 1];
		out += `${line}<li id="${CLOBBER_PREFIX}fn-${id}">${line}${before}${links.join(
			" "
		)}${after}${line}</li>`;
	}
	return `${out}${line}</ol>${line}</section>`;
};

/**
 * Print the whole document at its root, once every visitor is done: a reference
 * may name a definition that comes after it, and a footnote prints at the end.
 * @param {MarkdownPath} path the accessor positioned on the finished node
 * @param {PrintContext} writer the print context
 * @returns {string} the document's HTML, or `""` for a node below the root
 */
const printer = (path, writer) => {
	if (path.type() !== NodeType.Root) return "";
	/** @type {HtmlRun} */
	const run = {
		path,
		gfm: writer.options.dialect === "gfm",
		breaks: writer.options.mode !== "minify",
		defined: undefined,
		ids: undefined,
		called: new Map()
	};
	const [body] = renderParts(run, blockParts(path, path.node));
	if (run.called.size === 0) return body;
	const separator =
		body === "" || /[\r\n]$/.test(body) || !run.breaks ? "" : "\n";
	return `${body}${separator}${renderFootnotes(run)}`;
};

/** @type {MarkdownPrinterPlugin} */
const htmlPlugin = { printer };

module.exports.htmlPlugin = htmlPlugin;
