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
 * @param {MutablyBorrowed<SyntaxTree>} tree the tree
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
	/** @type {Mutable<Uint8Array<ArrayBuffer>>} */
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
 * @param {MutablyBorrowed<SyntaxTree>} tree the tree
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
 * @param {MutablyBorrowed<SyntaxTree>} tree the tree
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
 * Where a `rewrite` is, by depth: the node, its next child slot, and the next item of a list there.
 * @typedef {object} RewriteState
 * @property {number} depth how deep the node it is at is
 * @property {number[]} nodes the nodes
 * @property {number[]} fields the slots
 * @property {number[]} items the items
 */

/**
 * Walks on to the next node `rewrite` asks about, what it holds walked already.
 * @param {SyntaxTree} tree the tree
 * @param {Uint8Array} types by `NodeType`, 1 for one asked about
 * @param {MutablyBorrowed<number[]>} parents the nodes holding the one left, the outermost first, no parentheses
 * @param {RewriteState} state where the walk is, at the node asked about last
 * @param {number} other what stands there, -1 as the walk starts
 * @returns {number} the node, 0 past the last
 */
const walkToAsked = (tree, types, parents, state, other) => {
	const { nodes, fields, items } = state;
	const nodeTypes = tree._types;
	const bases = tree._bases;
	const slots = tree._slots;
	const listStarts = tree._listStarts;
	const listLengths = tree._listLengths;
	const listItems = tree._listItems;
	const childFrom = tree._childFrom;
	const childSlots = tree._childSlots;
	let { depth } = state;
	let asked = other !== -1;
	let leaves = asked;
	for (;;) {
		if (leaves) {
			const left = nodes[depth--];
			const parent = nodes[depth];
			if (nodeTypes[parent] !== NodeType.ParenthesizedExpression) {
				parents.pop();
			}
			if (asked && other !== left) {
				const item = items[depth];
				const at =
					bases[parent] +
					(childSlots[item === 0 ? fields[depth] - 1 : fields[depth]] >> 1);
				if (item === 0) slots[at] = other;
				else listItems[listStarts[slots[at]] + item - 1] = other;
			}
			asked = false;
		}
		const node = nodes[depth];
		const type = nodeTypes[node];
		const base = bases[node];
		const end = childFrom[type + 1];
		let field = fields[depth];
		let item = items[depth];
		let child = 0;
		while (field < end) {
			const encoded = childSlots[field];
			const value = slots[base + (encoded >> 1)];
			if ((encoded & 1) === 0) {
				child = value;
				field++;
			} else if (item < listLengths[value]) {
				child = listItems[listStarts[value] + item++];
			} else {
				field++;
				item = 0;
				continue;
			}
			if (child === 0) continue;
			const held = nodeTypes[child];
			// One holding nothing, which is not asked about, stays.
			if (types[held] === 1 || childFrom[held] !== childFrom[held + 1]) break;
			child = 0;
		}
		leaves = child === 0;
		if (leaves) {
			if (depth === 0) return 0;
			if (types[type] === 1) {
				state.depth = depth;
				return node;
			}
			continue;
		}
		if (type !== NodeType.ParenthesizedExpression) parents.push(node);
		fields[depth] = field;
		items[depth] = item;
		nodes[++depth] = child;
		fields[depth] = childFrom[nodeTypes[child]];
		items[depth] = 0;
	}
};

/**
 * Walks what a node holds, children first, putting what `leave` gives for
 * each node of the types asked for in its place.
 * @param {SyntaxTree} tree the tree
 * @param {number} root the node, which stays
 * @param {Uint8Array} types by `NodeType`, 1 for one `leave` is asked about
 * @param {MutablyBorrowed<number[]>} parents filled with the nodes holding the one left, the outermost first, no parentheses
 * @param {(node: number) => number} leave gives what stands there, the node itself where it stays
 * @returns {void}
 */
const rewrite = (tree, root, types, parents, leave) => {
	// WHY: V8 compiles each loop calling another `leave` again, so the walk
	// itself stays out of the one that does.
	tree._childrenFirst = false;
	/** @type {RewriteState} */
	const state = {
		depth: 0,
		nodes: [root],
		fields: [tree._childFrom[tree._types[root]]],
		items: [0]
	};
	let other = -1;
	for (;;) {
		const node = walkToAsked(tree, types, parents, state, other);
		if (node === 0) break;
		other = leave(node);
	}
};

module.exports = {
	adopt,
	copy,
	replaceChild,
	replaceNodes,
	rewrite
};
