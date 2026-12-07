/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Prints why objects are still alive in a V8 heap snapshot: for each one, the
 * shortest path that keeps it from a garbage collection root.
 *
 * `node tooling/heap-retainers.js <file.heapsnapshot> <ConstructorName or \@id> [count]`
 *
 * A `WeakMap` entry keeps its value only while its key and the map are both
 * alive, so its value is reached only once both are; weak edges hold nothing.
 */

const fs = require("fs");

/**
 * @typedef {object} HeapSnapshot
 * @property {{ meta: { node_fields: string[], edge_fields: string[], node_types: [string[]], edge_types: [string[]] } }} snapshot field layout
 * @property {number[]} nodes nodes, `node_fields.length` numbers each
 * @property {number[]} edges edges, `edge_fields.length` numbers each
 * @property {string[]} strings every name the nodes and edges index
 */

// `<name> / part of key (<key> @<id>) -> value (<value> @<id>) pair in WeakMap (table @<id>)`
const EPHEMERON_REGEXP =
	/ part of key \(.*?@(\d+)\) -> value \(.*?@(\d+)\) pair in WeakMap \(table @(\d+)\)/;

/**
 * @param {HeapSnapshot} heap the parsed snapshot
 * @param {string} target a constructor name, or `@<id>` for one node
 * @param {number} count how many matching objects to explain
 * @returns {string[]} a block of lines per object, its root first
 */
const retainers = (heap, target, count) => {
	const meta = heap.snapshot.meta;
	const nodeFieldCount = meta.node_fields.length;
	const edgeFieldCount = meta.edge_fields.length;
	const nodeTypes = meta.node_types[0];
	const edgeTypes = meta.edge_types[0];
	const typeField = meta.node_fields.indexOf("type");
	const nameField = meta.node_fields.indexOf("name");
	const idField = meta.node_fields.indexOf("id");
	const edgeCountField = meta.node_fields.indexOf("edge_count");
	const edgeTypeField = meta.edge_fields.indexOf("type");
	const edgeNameField = meta.edge_fields.indexOf("name_or_index");
	const toField = meta.edge_fields.indexOf("to_node");
	const { nodes, edges, strings } = heap;
	const nodeCount = nodes.length / nodeFieldCount;

	const firstEdge = new Uint32Array(nodeCount + 1);
	/** @type {Map<number, number>} */
	const byId = new Map();
	for (let node = 0; node < nodeCount; node++) {
		firstEdge[node + 1] =
			firstEdge[node] + nodes[node * nodeFieldCount + edgeCountField];
		byId.set(nodes[node * nodeFieldCount + idField], node);
	}

	const parent = new Int32Array(nodeCount).fill(-1);
	const parentEdge = new Int32Array(nodeCount).fill(-1);
	const reached = new Uint8Array(nodeCount);
	/** @type {Map<number, { from: number, edge: number, to: number, key: number | undefined, table: number | undefined }[]>} */
	const waiting = new Map();
	/** @type {number[]} */
	let next = [];

	/**
	 * @param {number} from the node the edge leaves
	 * @param {number} edge the edge's index
	 * @param {number} to the node it holds
	 * @param {number | undefined} key for a `WeakMap` entry, its key
	 * @param {number | undefined} table for a `WeakMap` entry, its map
	 * @returns {void}
	 */
	const follow = (from, edge, to, key, table) => {
		if (reached[to]) return;
		for (const needed of [key, table]) {
			if (needed !== undefined && !reached[needed]) {
				const list = waiting.get(needed) || [];
				list.push({ from, edge, to, key, table });
				waiting.set(needed, list);
				return;
			}
		}
		reached[to] = 1;
		parent[to] = from;
		parentEdge[to] = edge;
		next.push(to);
		const released = waiting.get(to);
		if (released === undefined) return;
		waiting.delete(to);
		for (const entry of released) {
			follow(entry.from, entry.edge, entry.to, entry.key, entry.table);
		}
	};

	reached[0] = 1;
	let queue = [0];
	while (queue.length > 0) {
		next = [];
		for (const node of queue) {
			for (let edge = firstEdge[node]; edge < firstEdge[node + 1]; edge++) {
				const offset = edge * edgeFieldCount;
				const type = edgeTypes[edges[offset + edgeTypeField]];
				if (type === "weak" || type === "shortcut") continue;
				const to = edges[offset + toField] / nodeFieldCount;
				const ephemeron =
					type === "internal"
						? EPHEMERON_REGEXP.exec(strings[edges[offset + edgeNameField]])
						: null;
				follow(
					node,
					edge,
					to,
					ephemeron ? byId.get(Number(ephemeron[1])) : undefined,
					ephemeron ? byId.get(Number(ephemeron[3])) : undefined
				);
			}
		}
		queue = next;
	}

	/**
	 * @param {number} node a node
	 * @returns {string} its type and name
	 */
	const describe = (node) =>
		`${nodeTypes[nodes[node * nodeFieldCount + typeField]]} ${
			strings[nodes[node * nodeFieldCount + nameField]]
		}`.slice(0, 100);
	/**
	 * @param {number} edge an edge
	 * @returns {string} how it names what it holds
	 */
	const via = (edge) => {
		const offset = edge * edgeFieldCount;
		const type = edgeTypes[edges[offset + edgeTypeField]];
		const name = edges[offset + edgeNameField];
		return type === "element" || type === "hidden"
			? `[${name}]`
			: `.${strings[name]}`;
	};

	const byIdTarget = /^@\d+$/.test(target)
		? byId.get(Number(target.slice(1)))
		: undefined;
	/** @type {string[]} */
	const lines = [];
	let found = 0;
	for (let node = 0; node < nodeCount && found < count; node++) {
		const matches =
			byIdTarget !== undefined
				? node === byIdTarget
				: nodeTypes[nodes[node * nodeFieldCount + typeField]] === "object" &&
					strings[nodes[node * nodeFieldCount + nameField]] === target;
		if (!matches || !reached[node]) continue;
		found++;
		/** @type {string[]} */
		const path = [];
		for (let at = node; parent[at] !== -1; at = parent[at]) {
			path.push(`  ${describe(parent[at])} ${via(parentEdge[at])}`);
		}
		lines.push(`${target} #${found}`, ...path.reverse());
	}
	if (found === 0) lines.push(`no ${target} is alive`);
	return lines;
};

if (require.main === module) {
	const [file, target, count] = process.argv.slice(2);
	const limit = count === undefined ? 1 : Number(count);
	if (!file || !target || !Number.isInteger(limit) || limit < 1) {
		process.stderr.write(
			"usage: node tooling/heap-retainers.js <file.heapsnapshot> <ConstructorName | @id> [count >= 1]\n"
		);
		process.exitCode = 1;
	} else {
		const heap = /** @type {HeapSnapshot} */ (
			JSON.parse(fs.readFileSync(file, "utf8"))
		);
		process.stdout.write(`${retainers(heap, target, limit).join("\n")}\n`);
	}
}

module.exports = retainers;
