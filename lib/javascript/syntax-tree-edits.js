/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { giveScratch, scratchBytes } = require("../util/scratchTables");
const { NodeType } = require("./data");

/** @import { SyntaxTree } from "./syntax-core.js" */

/**
 * Puts another node where one a node holds stands.
 * @param {SyntaxTree} tree the tree
 * @param {number} node the node
 * @param {number} child what it holds
 * @param {number} other what stands there instead
 * @returns {void}
 */
const replaceChild = (tree, node, child, other) => {
	const type = tree._types[node];
	const base = tree._bases[node];
	for (let f = tree._childFrom[type]; f < tree._childFrom[type + 1]; f++) {
		const encoded = tree._childSlots[f];
		const at = base + (encoded >> 1);
		const value = tree._slots[at];
		if ((encoded & 1) === 0) {
			if (value === child) tree._slots[at] = other;
		} else if (value !== 0) {
			const start = tree._listStarts[value];
			for (let i = start + tree._listLengths[value] - 1; i >= start; i--) {
				if (tree._listItems[i] === child) tree._listItems[i] = other;
			}
		}
	}
	if (other > node) tree._childrenFirst = false;
};

/**
 * Puts other nodes where nodes stand, in every record holding one.
 * @param {SyntaxTree} tree the tree
 * @param {Map<number, number>} written by node, what stands there instead
 * @returns {void}
 */
const replaceNodes = (tree, written) => {
	if (written.size === 0) return;
	// Most nodes stay, so a byte is asked before the map.
	const marks = scratchBytes(tree._nodeCount + 1);
	for (const node of written.keys()) marks[node] = 1;
	const slots = tree._slots;
	const listItems = tree._listItems;
	for (let node = 1; node <= tree._nodeCount; node++) {
		const type = tree._types[node];
		const base = tree._bases[node];
		for (
			let f = tree._childFrom[type], end = tree._childFrom[type + 1];
			f < end;
			f++
		) {
			const encoded = tree._childSlots[f];
			const at = base + (encoded >> 1);
			const value = slots[at];
			if (value === 0) continue;
			if ((encoded & 1) === 0) {
				if (marks[value] === 1) {
					slots[at] = /** @type {number} */ (written.get(value));
				}
				continue;
			}
			const start = tree._listStarts[value];
			for (let i = start + tree._listLengths[value] - 1; i >= start; i--) {
				if (marks[listItems[i]] === 1) {
					listItems[i] = /** @type {number} */ (written.get(listItems[i]));
				}
			}
		}
	}
	giveScratch(marks);
	tree._childrenFirst = false;
};

/**
 * Makes a node what another one is, keeping its number and place.
 * @param {SyntaxTree} tree the tree
 * @param {number} node the node
 * @param {number} other the one whose record it takes, which nothing holds
 * @returns {void}
 */
const adopt = (tree, node, other) => {
	tree._types[node] = tree._types[other];
	tree._bases[node] = tree._bases[other];
	tree._flags[node] = tree._flags[other];
};

/**
 * Copies a node and what it holds.
 * @param {SyntaxTree} tree the tree
 * @param {number} node a node
 * @param {(node: number, copy: number) => void} copied told each node copied, what it holds first
 * @returns {number} a copy of it, with what it holds
 */
const copy = (tree, node, copied) => {
	const type = tree._types[node];
	const made = tree._allocate(
		type,
		tree._starts[node],
		tree._ends[node],
		tree._slotCounts[type]
	);
	tree._flags[made] = tree._flags[node];
	const from = tree._bases[node];
	const to = tree._bases[made];
	tree._slots.copyWithin(to, from, from + tree._slotCounts[type]);
	for (let f = tree._childFrom[type]; f < tree._childFrom[type + 1]; f++) {
		const encoded = tree._childSlots[f];
		const at = encoded >> 1;
		const value = tree._slots[from + at];
		if (value === 0) continue;
		if ((encoded & 1) === 0) {
			const child = copy(tree, value, copied);
			tree._slots[to + at] = child;
			continue;
		}
		/** @type {number[]} */
		const items = [];
		for (let i = 0; i < tree._listLengths[value]; i++) {
			const item = tree._listItems[tree._listStarts[value] + i];
			items.push(item === 0 ? 0 : copy(tree, item, copied));
		}
		tree._slots[to + at] = tree._addList(items);
	}
	tree._childrenFirst = false;
	copied(node, made);
	return made;
};

/**
 * Walks what a node holds, children first, putting what `leave` gives for
 * each node of the types asked for in its place.
 * @param {SyntaxTree} tree the tree
 * @param {number} root the node, which stays
 * @param {Uint8Array} types by `NodeType`, 1 for one `leave` is asked about
 * @param {number[]} parents filled with the nodes holding the one left, the outermost first, no parentheses
 * @param {(node: number) => number} leave gives what stands there, the node itself where it stays
 * @returns {void}
 */
const rewrite = (tree, root, types, parents, leave) => {
	// By depth: the node, its next child slot, and the next item of a list there.
	const nodes = [root];
	const fields = [tree._childFrom[tree._types[root]]];
	const items = [0];
	for (let depth = 0; depth >= 0;) {
		const node = nodes[depth];
		const type = tree._types[node];
		let child = 0;
		const end = tree._childFrom[type + 1];
		while (child === 0 && fields[depth] < end) {
			const encoded = tree._childSlots[fields[depth]];
			const value = tree._slots[tree._bases[node] + (encoded >> 1)];
			if ((encoded & 1) === 0) {
				child = value;
				fields[depth]++;
			} else if (items[depth] < tree._listLengths[value]) {
				child = tree._listItems[tree._listStarts[value] + items[depth]++];
			} else {
				fields[depth]++;
				items[depth] = 0;
			}
			// One holding nothing, which `leave` is not asked about, stays.
			if (child !== 0) {
				const held = tree._types[child];
				if (
					types[held] !== 1 &&
					tree._childFrom[held] === tree._childFrom[held + 1]
				) {
					child = 0;
				}
			}
		}
		if (child !== 0) {
			if (type !== NodeType.ParenthesizedExpression) parents.push(node);
			depth++;
			nodes[depth] = child;
			fields[depth] = tree._childFrom[tree._types[child]];
			items[depth] = 0;
			continue;
		}
		depth--;
		if (depth < 0) break;
		const parent = nodes[depth];
		const other = types[type] === 1 ? leave(node) : node;
		if (tree._types[parent] !== NodeType.ParenthesizedExpression) {
			parents.pop();
		}
		if (other === node) continue;
		const list = items[depth] !== 0;
		const encoded = tree._childSlots[fields[depth] - (list ? 0 : 1)];
		const slot = tree._slots[tree._bases[parent] + (encoded >> 1)];
		if (list) {
			tree._listItems[tree._listStarts[slot] + items[depth] - 1] = other;
		} else {
			tree._slots[tree._bases[parent] + (encoded >> 1)] = other;
		}
	}
	tree._childrenFirst = false;
};

module.exports = {
	adopt,
	copy,
	replaceChild,
	replaceNodes,
	rewrite
};
