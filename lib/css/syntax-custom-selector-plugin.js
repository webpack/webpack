/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { Node } from "./syntax-parser.js" */

const {
	NodeType,
	S,
	T,
	copyContainer,
	customNameOf,
	makeKeptNodes,
	makePseudo,
	materializeList,
	spendCustomExpansion
} = require("./syntax-core");
const { ALLOWS_IS_SELECTOR } = require("./syntax-targets");

// What `:is()` adds around the list a name stands for.
const PSEUDO_LENGTH = 5;

/**
 * @param {Node} node a node
 * @returns {boolean} true for whitespace
 */
const isWhitespace = (node) => T._types[node] === NodeType.Whitespace;

/**
 * @param {Node[]} nodes a selector's nodes
 * @param {number} at a node's index
 * @returns {string} the `@custom-selector` name it is, or `""`: after one `:`, two making a pseudo-element
 */
const referenceAt = (nodes, at) =>
	at !== 0 &&
	T._types[nodes[at - 1]] === NodeType.Colon &&
	(at === 1 || T._types[nodes[at - 2]] !== NodeType.Colon)
		? customNameOf(nodes[at])
		: "";

/**
 * Whether a node holds selectors of its own: a pseudo's arguments, or the
 * `(...)` a `@scope` writes one in.
 * @param {Node} node a node
 * @returns {boolean} true when it may
 */
const mayHoldSelectors = (node) =>
	T._types[node] === NodeType.Function ||
	(T._types[node] === NodeType.SimpleBlock &&
		S._input[T._starts[node]] === "(");

/**
 * Put the list each `@custom-selector` name stands for where the name stands.
 *
 * The list is always held by an `:is()`: it may name alternatives, and even a
 * lone type selector cannot be put into a compound another part opened.
 * @param {Node[]} nodes a selector's nodes
 * @returns {Node[] | null} the nodes to stand for them, or null where none changes
 */
const writeCustomSelectors = (nodes) => {
	/** @type {Node[] | null} */
	let out = null;
	for (let i = 0; i < nodes.length; i++) {
		const node = nodes[i];
		const name = referenceAt(nodes, i);
		if (name !== "") {
			const stated =
				/** @type {import("./syntax-core").CustomNames} */
				(S._customNames).selectors.get(name);
			if (
				stated !== undefined &&
				spendCustomExpansion(stated.length + PSEUDO_LENGTH)
			) {
				if (out === null) out = nodes.slice(0, i);
				// The colon is the one the `:is()` opens with.
				out.pop();
				for (const one of makePseudo("is", makeKeptNodes(stated.nodes))) {
					out.push(one);
				}
				continue;
			}
		} else if (mayHoldSelectors(node)) {
			const held = writeCustomSelectors(materializeList(node));
			if (held !== null) {
				if (out === null) out = nodes.slice(0, i);
				out.push(copyContainer(node, held));
				continue;
			}
		}
		if (out !== null) out.push(node);
	}
	return out;
};

/**
 * @param {Node[]} nodes a selector list's nodes
 * @param {string[]} names takes each name they ask for
 * @returns {void}
 */
const collectReferences = (nodes, names) => {
	for (let i = 0; i < nodes.length; i++) {
		const name = referenceAt(nodes, i);
		if (name !== "") {
			names.push(name);
		} else if (mayHoldSelectors(nodes[i])) {
			collectReferences(materializeList(nodes[i]), names);
		}
	}
};

/**
 * Where the list a `@custom-selector` prelude states starts: past the name.
 * @param {Node[]} prelude the rule's prelude
 * @returns {number} the index of its first node, or -1 where it states none
 */
const listStart = (prelude) => {
	const colon = prelude.findIndex((node) => !isWhitespace(node));
	if (colon + 1 >= prelude.length || referenceAt(prelude, colon + 1) === "") {
		return -1;
	}
	return prelude.findIndex((node, i) => i > colon + 1 && !isWhitespace(node));
};

/**
 * Puts the list each `@custom-selector` name stands for where a selector asks
 * for it. Loaded (`getCustomSelectorPlugin` in `syntax-core.js`) by the first
 * print with `transforms.customSelectors` that meets such a rule.
 */
class CustomSelectorPlugin {
	/**
	 * Read what a `@custom-selector` rule states.
	 * @param {Node[]} prelude the rule's prelude
	 * @returns {{ name: string, nodes: Node[] } | null} the name and its list, or null where it states none
	 */
	statement(prelude) {
		const at = listStart(prelude);
		return at === -1
			? null
			: {
					name: referenceAt(
						prelude,
						prelude.findIndex((node) => !isWhitespace(node)) + 1
					),
					nodes: prelude.slice(at)
				};
	}

	/**
	 * The names a selector list asks for.
	 * @param {Node[]} nodes the list's nodes
	 * @returns {string[]} the names
	 */
	references(nodes) {
		/** @type {string[]} */
		const names = [];
		collectReferences(nodes, names);
		return names;
	}

	/**
	 * Put the list each name a selector list asks for stands for in it.
	 * @param {Node[]} nodes the list's nodes
	 * @returns {Node[] | null} the nodes to stand for them, or null where none changes
	 */
	write(nodes) {
		return writeCustomSelectors(nodes);
	}

	/**
	 * Put the list each name a rule's prelude asks for stands for in it.
	 * @param {Node} rule the rule
	 * @returns {Node[] | null} the prelude to stand for its own, or null where none changes
	 */
	prelude(rule) {
		return writeCustomSelectors(materializeList(rule));
	}

	/**
	 * Whether a `@custom-selector` rule goes: no engine reads one, but a name is
	 * only written out where `:is()` can carry what it stands for.
	 * @param {Node} rule the rule
	 * @returns {boolean} true when it is dropped
	 */
	drops(rule) {
		return (
			(S._targetAllows & ALLOWS_IS_SELECTOR) !== 0 &&
			listStart(materializeList(rule)) !== -1
		);
	}
}

module.exports = CustomSelectorPlugin;
