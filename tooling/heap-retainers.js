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

	/**
	 * @param {number} edge an edge
	 * @returns {{ key: number | undefined, table: number | undefined }} for a `WeakMap` entry, its key and map
	 */
	const ephemeronOf = (edge) => {
		const offset = edge * edgeFieldCount;
		const match =
			edgeTypes[edges[offset + edgeTypeField]] === "internal"
				? EPHEMERON_REGEXP.exec(strings[edges[offset + edgeNameField]])
				: null;
		return match
			? { key: byId.get(Number(match[1])), table: byId.get(Number(match[3])) }
			: { key: undefined, table: undefined };
	};
	/**
	 * @param {number} edge an edge
	 * @returns {boolean} whether it can hold what it points to at all
	 */
	const isStrong = (edge) => {
		const type = edgeTypes[edges[edge * edgeFieldCount + edgeTypeField]];
		return type !== "weak" && type !== "shortcut";
	};

	// First which nodes are alive: a `WeakMap` entry holds its value only once
	// its key and map are, so an entry waits on them; a stack, not recursion, as chains run long.
	const live = new Uint8Array(nodeCount);
	/** @type {Map<number, { to: number, key: number | undefined, table: number | undefined }[]>} */
	const waiting = new Map();
	/** @type {number[]} */
	const stack = [0];
	live[0] = 1;
	/**
	 * @param {number} to the node an edge holds
	 * @param {number | undefined} key for a `WeakMap` entry, its key
	 * @param {number | undefined} table for a `WeakMap` entry, its map
	 * @returns {void}
	 */
	const reach = (to, key, table) => {
		if (live[to]) return;
		for (const needed of [key, table]) {
			if (needed !== undefined && !live[needed]) {
				const list = waiting.get(needed) || [];
				list.push({ to, key, table });
				waiting.set(needed, list);
				return;
			}
		}
		live[to] = 1;
		stack.push(to);
	};
	while (stack.length > 0) {
		const node = /** @type {number} */ (stack.pop());
		const released = waiting.get(node);
		if (released !== undefined) {
			waiting.delete(node);
			for (const entry of released) reach(entry.to, entry.key, entry.table);
		}
		for (let edge = firstEdge[node]; edge < firstEdge[node + 1]; edge++) {
			if (!isStrong(edge)) continue;
			const { key, table } = ephemeronOf(edge);
			reach(
				edges[edge * edgeFieldCount + toField] / nodeFieldCount,
				key,
				table
			);
		}
	}

	// Then the shortest path to each, over the edges that hold: a `WeakMap`
	// entry counts only when its key and map are alive.
	const parent = new Int32Array(nodeCount).fill(-1);
	const parentEdge = new Int32Array(nodeCount).fill(-1);
	const reached = new Uint8Array(nodeCount);
	reached[0] = 1;
	let queue = [0];
	while (queue.length > 0) {
		/** @type {number[]} */
		const next = [];
		for (const node of queue) {
			for (let edge = firstEdge[node]; edge < firstEdge[node + 1]; edge++) {
				if (!isStrong(edge)) continue;
				const to = edges[edge * edgeFieldCount + toField] / nodeFieldCount;
				if (reached[to]) continue;
				const { key, table } = ephemeronOf(edge);
				if (
					(key !== undefined && !live[key]) ||
					(table !== undefined && !live[table])
				) {
					continue;
				}
				reached[to] = 1;
				parent[to] = node;
				parentEdge[to] = edge;
				next.push(to);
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
