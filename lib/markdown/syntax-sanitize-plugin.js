/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { A, NodeType, Part, S, T } = require("./syntax-core");

/** @import { MarkdownTreePlugin, Node } from "./syntax-parser.js" */

// The schemes github.com allows, as micromark does by default.
const LINK_PROTOCOL = /^(?:https?|ircs?|mailto|xmpp)$/i;
const IMAGE_PROTOCOL = /^https?$/i;

/**
 * Whether a destination is relative or names an allowed scheme. A browser skips
 * control characters in a scheme, and a scheme holding one is no allowed one.
 * @param {string} url a decoded destination
 * @param {RegExp} allowed the allowed schemes
 * @returns {boolean} whether it is safe
 */
const isSafeUrl = (url, allowed) => {
	const scheme = /^([^/?#:]*):/.exec(url);
	return scheme === null || allowed.test(scheme[1]);
};

/**
 * Turn the references of images whose definition only a link may use into images
 * with no destination, leaving the definition to the links sharing it.
 * @param {Map<string, Node>} definitions each label's first definition
 * @returns {void}
 */
const emptyImageReferences = (definitions) => {
	for (let node = 1; node <= T._nodeCount; node++) {
		if (T._types[node] !== NodeType.ImageReference) continue;
		const source = definitions.get(A.name(node));
		if (
			source === undefined ||
			isSafeUrl(A.textOf(Part.url, source) || "", IMAGE_PROTOCOL)
		) {
			continue;
		}
		T._types[node] = NodeType.Image;
		T._texts[node] = undefined;
		T._aux0[node] = 0;
		T._urlStarts[node] = T._urlStarts[source];
		T._urlEnds[node] = T._urlStarts[source];
		T._titleStarts[node] = T._titleStarts[source];
		T._titleEnds[node] = T._titleEnds[source];
		T._titleTexts[node] = T._titleTexts[source];
		S._keptEdited = true;
	}
};

/**
 * Make what an untrusted author wrote safe to show, as micromark does unless told
 * otherwise: raw HTML becomes text, and a destination with any other scheme than
 * the allowed ones is emptied.
 * @type {MarkdownTreePlugin}
 */
const sanitizePlugin = {
	stage: 100,
	apply() {
		let hadHtml = false;
		let linkOnly = false;
		/** @type {Map<string, Node>} */
		const definitions = new Map();
		for (let node = 1; node <= T._nodeCount; node++) {
			const type = T._types[node];
			if (type === NodeType.Definition && !definitions.has(A.name(node))) {
				definitions.set(A.name(node), node);
				linkOnly =
					linkOnly ||
					!isSafeUrl(A.textOf(Part.url, node) || "", IMAGE_PROTOCOL);
			}
			if (type === NodeType.Html) {
				hadHtml = true;
				T._types[node] = NodeType.Text;
				T._texts[node] = String(T._texts[node]).replace(/(?:\r\n?|\n)$/, "");
			} else if (
				(type === NodeType.Link ||
					type === NodeType.Definition ||
					type === NodeType.Image) &&
				!isSafeUrl(
					A.textOf(Part.url, node) || "",
					type === NodeType.Image ? IMAGE_PROTOCOL : LINK_PROTOCOL
				)
			) {
				// Never a GFM autolink literal, which has no range but an allowed scheme.
				T._urlEnds[node] = T._urlStarts[node];
			} else {
				continue;
			}
			S._keptEdited = true;
		}
		if (linkOnly) emptyImageReferences(definitions);
		if (!hadHtml) return;
		// WHY: raw HTML ends the syntax around it, so `[a](javascript:x<!--(-->)` is
		// no link. Escaped, it no longer does, and text copied from the source would
		// read as that link again in a Markdown print: all text is escaped then.
		for (let node = 1; node <= T._nodeCount; node++) {
			if (T._types[node] === NodeType.Text) T._ends[node] = T._starts[node];
		}
	}
};

module.exports.sanitizePlugin = sanitizePlugin;
