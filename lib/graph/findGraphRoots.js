/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { first } = require("../util/SetHelpers");

const NO_MARKER = 0;
const IN_PROGRESS_MARKER = 1;
const DONE_MARKER = 2;
const CANDIDATE_MARKER = 3;

/**
 * Defines the nodes type used by this module.
 * @template T
 * @typedef {Set<GraphNode<T>>} Nodes
 */

/**
 * Represents the node runtime component.
 * @template T
 */
class GraphNode {
	/**
	 * Creates an instance of GraphNode.
	 * @param {T} item the value of the node
	 */
	constructor(item) {
		/** @type {T} */
		this.item = item;
		/** @type {Nodes<T>} */
		this.dependencies = new Set();
		/** @type {SCC<T>} */
		this.scc = new SCC();
		// Each node starts as a single-node SCC
		this.scc.nodes.add(this);
		/** @type {number} */
		this.incoming = 0;
	}
}

/**
 * SCC (strongly connected component)
 * @template T
 */
class SCC {
	constructor() {
		/** @type {Nodes<T>} */
		this.nodes = new Set();
		/** @type {number} */
		this.marker = NO_MARKER;
	}
}

/**
 * Defines the stack entry type used by this module.
 * @template T
 * @typedef {object} StackEntry
 * @property {GraphNode<T>} node
 * @property {GraphNode<T>[]} openEdges
 */

/**
 * Returns graph roots of the items.
 * @template T
 * @param {Iterable<T>} items list of items
 * @param {(item: T) => Iterable<T>} getDependencies function to get dependencies of an item (items that are not in list are ignored)
 * @returns {Iterable<T>} graph roots of the items
 */
module.exports = (items, getDependencies) => {
	/** @type {Map<T, number>} */
	const itemToIndex = new Map();
	/** @type {T[]} */
	const indexToItem = [];
	for (const item of items) {
		if (itemToIndex.has(item)) continue;
		itemToIndex.set(item, indexToItem.length);
		indexToItem.push(item);
	}

	// Early exit when there is only one node
	const count = indexToItem.length;
	if (count <= 1) return items;

	// Edges of item `i` are `edges[edgesStart[i]]` to `edges[edgesStart[i + 1] - 1]`
	/** @type {number[]} */
	const edges = [];
	const edgesStart = new Uint32Array(count + 1);
	const hasIncomingEdge = new Uint8Array(count);
	for (let i = 0; i < count; i++) {
		for (const dep of getDependencies(indexToItem[i])) {
			const depIndex = itemToIndex.get(dep);
			if (depIndex !== undefined) {
				edges.push(depIndex);
				hasIncomingEdge[depIndex] = 1;
			}
		}
		edgesStart[i + 1] = edges.length;
	}

	// WHY: when the items without incoming edges reach every item, each is a
	// root SCC of its own and no other SCC is a root; this skips building SCCs
	// for the common acyclic case. Otherwise the full walk below decides.
	const queue = new Uint32Array(count);
	const reached = new Uint8Array(count);
	let queueLength = 0;
	for (let i = 0; i < count; i++) {
		if (hasIncomingEdge[i] === 0) {
			queue[queueLength++] = i;
			reached[i] = 1;
		}
	}
	const rootCount = queueLength;
	for (let i = 0; i < queueLength; i++) {
		const index = queue[i];
		for (let e = edgesStart[index]; e < edgesStart[index + 1]; e++) {
			const depIndex = edges[e];
			if (reached[depIndex] === 0) {
				reached[depIndex] = 1;
				queue[queueLength++] = depIndex;
			}
		}
	}
	if (rootCount > 0 && queueLength === count) {
		/** @type {Set<T>} */
		const rootItems = new Set();
		for (let i = 0; i < rootCount; i++) rootItems.add(indexToItem[queue[i]]);
		return rootItems;
	}

	/** @type {GraphNode<T>[]} */
	const nodes = indexToItem.map((item) => new GraphNode(item));

	// Build graph edges
	for (let i = 0; i < count; i++) {
		const node = nodes[i];
		for (let e = edgesStart[i]; e < edgesStart[i + 1]; e++) {
			node.dependencies.add(nodes[edges[e]]);
		}
	}

	// All candidate root SCCs, they will be removed once an incoming edge is found
	/** @type {Set<SCC<T>>} */
	const rootSCCs = new Set();

	for (const selectedNode of nodes) {
		// DFS walk only once per unseen SCC
		if (selectedNode.scc.marker === NO_MARKER) {
			selectedNode.scc.marker = IN_PROGRESS_MARKER;

			// Keep a stack to avoid recursive walk
			/** @type {StackEntry<T>[]} */
			const stack = [
				{
					node: selectedNode,
					openEdges: [...selectedNode.dependencies]
				}
			];

			while (stack.length > 0) {
				const topOfStack = stack[stack.length - 1];

				// Process one unvisited outgoing edge if available
				if (topOfStack.openEdges.length > 0) {
					const dependency =
						/** @type {GraphNode<T>} */
						(topOfStack.openEdges.pop());
					const depSCC = dependency.scc;
					switch (depSCC.marker) {
						case NO_MARKER:
							// First time we see this SCC: enter it
							stack.push({
								node: dependency,
								openEdges: [...dependency.dependencies]
							});
							depSCC.marker = IN_PROGRESS_MARKER;
							break;
						case IN_PROGRESS_MARKER: {
							// A back-edge to an SCC still on the stack merges every SCC
							// above it - in `A -> B -> C -> D` with `D -> B`, reaching `B`
							// from `D` puts `B`, `C` and `D` into one SCC.
							/** @type {Set<SCC<T>>} */
							const sccsToMerge = new Set();
							for (
								let i = stack.length - 1;
								stack[i].node.scc !== depSCC;
								i--
							) {
								sccsToMerge.add(stack[i].node.scc);
							}
							for (const sccToMerge of sccsToMerge) {
								for (const nodeInMergedSCC of sccToMerge.nodes) {
									nodeInMergedSCC.scc = depSCC;
									depSCC.nodes.add(nodeInMergedSCC);
								}
							}
							break;
						}
						case CANDIDATE_MARKER:
							// This finished SCC was previously considered as root SCC
							// We just found a new incoming edge, so it is no longer a candidate
							rootSCCs.delete(depSCC);
							depSCC.marker = DONE_MARKER;
							break;
						case DONE_MARKER:
							// Already finalized and not a candidate
							break;
					}
				} else {
					// All dependencies of the current node have been processed
					// So we leave the node
					stack.pop();
					// An SCC is DONE only once the popped node is its last one on
					// the stack. In `A -> B -> C -> D` with `D -> B`, popping `B` onto a
					// stack topped by `A` - a different SCC - finalizes B's.
					if (
						stack.length &&
						topOfStack.node.scc !== stack[stack.length - 1].node.scc
					) {
						topOfStack.node.scc.marker = DONE_MARKER;
					}
				}
			}
			const scc = selectedNode.scc;
			// This SCC is complete and currently has no known incoming edge
			scc.marker = CANDIDATE_MARKER;
			rootSCCs.add(scc);
		}
	}

	/** @type {Set<T>} */
	const rootNodes = new Set();

	// For each root SCC, we select node with the most incoming edges
	// from within the same SCC
	for (const scc of rootSCCs) {
		if (scc.nodes.size === 1) {
			rootNodes.add(/** @type {GraphNode<T>} */ (first(scc.nodes)).item);
			continue;
		}
		let max = 0;
		/** @type {Nodes<T>} */
		const nodes = new Set(scc.nodes);
		for (const node of scc.nodes) {
			for (const dep of node.dependencies) {
				if (scc.nodes.has(dep)) {
					dep.incoming++;
					if (dep.incoming < max) continue;
					if (dep.incoming > max) {
						nodes.clear();
						max = dep.incoming;
					}
					nodes.add(dep);
				}
			}
		}
		for (const node of nodes) {
			rootNodes.add(node.item);
		}
	}

	// When root nodes were found, return them
	if (rootNodes.size > 0) return rootNodes;

	throw new Error("Implementation of findGraphRoots is broken");
};
