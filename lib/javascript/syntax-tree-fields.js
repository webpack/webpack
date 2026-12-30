/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { Field, NODE_FIELDS, NodeType, Part } = require("./data");

/** @import { TreeNodeType, TreeTables } from "./syntax-parser.js" */

// A field of a `SyntaxTree` node holds a child node, a list of them, a string,
// a flag, a literal's value, or a string the node lacks while unset.
const FIELD_NODE = 0;
const FIELD_LIST = 1;
const FIELD_STRING = 2;
const FIELD_FLAG = 3;
const FIELD_VALUE = 4;
const FIELD_OPTIONAL = 5;

/** @type {Record<string, number>} */
const FIELD_KINDS = {
	node: FIELD_NODE,
	list: FIELD_LIST,
	string: FIELD_STRING,
	flag: FIELD_FLAG,
	value: FIELD_VALUE,
	optional: FIELD_OPTIONAL
};

/** @type {(TreeNodeType | undefined)[] | undefined} */
let treeNodeTypes;
/** @type {(TreeNodeType | undefined)[] | undefined} */
let typeScriptNodeTypes;

// How many `Field`s and `Part`s a type's row of the flat tables below holds.
const FIELD_STRIDE = Object.keys(Field).length + 1;
const PART_STRIDE = Object.keys(Part).length + 1;

/** @type {TreeTables | undefined} */
let treeTables;
/** @type {TreeTables | undefined} */
let typeScriptTreeTables;

/**
 * @param {boolean} typescript whether they lay out a full TypeScript tree
 * @returns {TreeTables} the node types' flat tables, new ones
 */
const makeTreeTables = (typescript) => {
	const types = getTreeNodeTypes(typescript);
	/** @type {Mutable<Int8Array<ArrayBuffer>>} */
	const slotCounts = new Int8Array(types.length).fill(-1);
	/** @type {Mutable<Int8Array<ArrayBuffer>>} */
	const fieldSlots = new Int8Array(types.length * FIELD_STRIDE).fill(-1);
	/** @type {Mutable<Int8Array<ArrayBuffer>>} */
	const partSlots = new Int8Array(types.length * PART_STRIDE).fill(-1);
	/** @type {Mutable<Int8Array<ArrayBuffer>>} */
	const nameSlots = new Int8Array(types.length).fill(-1);
	/** @type {Mutable<Int8Array<ArrayBuffer>>} */
	const valueSlots = new Int8Array(types.length).fill(-1);
	/** @type {Mutable<Int16Array<ArrayBuffer>>} */
	const childFrom = new Int16Array(types.length + 1);
	/**
	 * @type {Mutable<number[]>}
	 */
	const childList = [];
	for (let type = 0; type < types.length; type++) {
		childFrom[type] = childList.length;
		const descriptor = types[type];
		if (descriptor === undefined) continue;
		for (const field of descriptor.fields) {
			if (field.kind === FIELD_NODE) childList.push(field.slot * 2);
			else if (field.kind === FIELD_LIST) childList.push(field.slot * 2 + 1);
		}
		slotCounts[type] = descriptor.slotCount;
		fieldSlots.set(descriptor.fieldSlots, type * FIELD_STRIDE);
		partSlots.set(descriptor.partSlots, type * PART_STRIDE);
		nameSlots[type] = descriptor.nameSlot;
		valueSlots[type] = descriptor.valueSlot;
	}
	childFrom[types.length] = childList.length;
	/** @type {Mutable<Int8Array<ArrayBuffer>>} */
	const childSlots = new Int8Array(childList.length);
	for (let i = 0; i < childList.length; i++) childSlots[i] = childList[i];
	return {
		slotCounts,
		fieldSlots,
		partSlots,
		nameSlots,
		valueSlots,
		childFrom,
		childSlots
	};
};

/**
 * @param {boolean} typescript whether they lay out a full TypeScript tree
 * @returns {TreeTables} the node types' flat tables
 */
const getTreeTables = (typescript) => {
	if (typescript) {
		if (typeScriptTreeTables === undefined) {
			typeScriptTreeTables = makeTreeTables(true);
		}
		return typeScriptTreeTables;
	}
	if (treeTables === undefined) treeTables = makeTreeTables(false);
	return treeTables;
};

/**
 * @param {MutablyBorrowed<(TreeNodeType | undefined)[]>} types the node types to add to, by their `NodeType`
 * @param {Borrowed<Record<string, string>>} nodeFields each type's fields, by its name
 * @returns {void}
 */
const addNodeTypes = (types, nodeFields) => {
	const fieldCount = FIELD_STRIDE;
	const partCount = PART_STRIDE;
	for (const name of Object.keys(nodeFields)) {
		const spec = nodeFields[name];
		/**
		 * @type {Mutable<TreeNodeType>}
		 */
		const type = {
			name,
			fields: [],
			byName: new Map(),
			slotCount: 0,
			fieldSlots: new Int8Array(fieldCount).fill(-1),
			partSlots: new Int8Array(partCount).fill(-1),
			nameSlot: -1,
			valueSlot: -1
		};
		for (const part of spec === "" ? [] : spec.split(" ")) {
			// name, kind and slot, then the edition and the last one before, if any
			const pieces = part.split(":", 5);
			const fieldName = pieces[0];
			const kind = FIELD_KINDS[pieces[1]];
			const slot = Number(pieces[2]);
			const edition = pieces.length > 3 ? Number(pieces[3]) : 0;
			const lastBefore = pieces.length > 4 ? Number(pieces[4]) : 0;
			type.byName.set(fieldName, type.fields.length);
			type.fields.push({ name: fieldName, kind, slot, edition, lastBefore });
			if (kind === FIELD_FLAG) continue;
			type.slotCount++;
			if (kind === FIELD_NODE || kind === FIELD_LIST) {
				type.fieldSlots[
					/** @type {Record<string, number>} */ (Field)[fieldName]
				] = slot * 2 + (kind === FIELD_LIST ? 1 : 0);
			} else if (kind === FIELD_VALUE) {
				type.valueSlot = slot;
			} else if (fieldName === "name") {
				type.nameSlot = slot;
			} else {
				type.partSlots[
					/** @type {Record<string, number>} */ (Part)[fieldName]
				] = slot;
			}
		}
		types[/** @type {Record<string, number>} */ (NodeType)[name]] = type;
	}
};

/**
 * Lays out the types a full TypeScript tree alone holds, or holds with more fields.
 * @param {MutablyBorrowed<(TreeNodeType | undefined)[]>} types JavaScript's node types
 * @returns {CompiledAs<void, undefined>} nothing; compiled code writes no such tree
 */
const addTypeScriptNodeTypes = (types) => {
	addNodeTypes(types, require("./typescript-data").TYPESCRIPT_NODE_FIELDS);
};

/**
 * @param {boolean} typescript whether to lay out a full TypeScript tree, whose nodes hold more fields
 * @returns {(TreeNodeType | undefined)[]} every node type, by its `NodeType`
 */
const readTreeNodeTypes = (typescript) => {
	/** @type {Mutable<(TreeNodeType | undefined)[]>} */
	const types = [undefined];
	addNodeTypes(types, NODE_FIELDS);
	if (typescript) addTypeScriptNodeTypes(types);
	return types;
};

/**
 * Reads the node types off `NODE_FIELDS` on first use, so a parse that never
 * builds a `SyntaxTree` allocates none of them.
 * @param {boolean=} typescript whether to lay out a full TypeScript tree
 * @returns {(TreeNodeType | undefined)[]} every node type, by its `NodeType`
 */
const getTreeNodeTypes = (typescript = false) => {
	if (typescript) {
		if (typeScriptNodeTypes === undefined) {
			typeScriptNodeTypes = readTreeNodeTypes(true);
		}
		return typeScriptNodeTypes;
	}
	if (treeNodeTypes === undefined) treeNodeTypes = readTreeNodeTypes(false);
	return treeNodeTypes;
};

// Each node type's child fields, the order they are written in: the fields
// holding a node or a list of them, built on first use.
/** @type {number[][] | undefined} */
let childFields;
/** @type {number[][] | undefined} */
let typeScriptChildFields;

/**
 * @param {boolean} typescript whether to read a full TypeScript tree's nodes
 * @returns {number[][]} by `NodeType`, the `Field`s holding its children
 */
const readChildFields = (typescript) => {
	/** @type {Mutable<number[][]>} */
	const byType = [];
	const types = getTreeNodeTypes(typescript);
	for (let type = 0; type < types.length; type++) {
		const descriptor = types[type];
		/** @type {Mutable<number[]>} */
		const fields = [];
		if (descriptor !== undefined) {
			for (const field of descriptor.fields) {
				if (field.kind === FIELD_NODE || field.kind === FIELD_LIST) {
					fields.push(
						/** @type {Record<string, number>} */ (Field)[field.name]
					);
				}
			}
		}
		byType.push(fields);
	}
	return byType;
};

/**
 * @param {boolean=} typescript whether to read a full TypeScript tree's nodes
 * @returns {number[][]} by `NodeType`, the `Field`s holding its children
 */
const getChildFields = (typescript = false) => {
	if (typescript) {
		if (typeScriptChildFields === undefined) {
			typeScriptChildFields = readChildFields(true);
		}
		return typeScriptChildFields;
	}
	if (childFields === undefined) childFields = readChildFields(false);
	return childFields;
};

module.exports.FIELD_FLAG = FIELD_FLAG;
module.exports.FIELD_LIST = FIELD_LIST;
module.exports.FIELD_NODE = FIELD_NODE;
module.exports.FIELD_OPTIONAL = FIELD_OPTIONAL;
module.exports.FIELD_STRIDE = FIELD_STRIDE;
module.exports.FIELD_VALUE = FIELD_VALUE;
module.exports.PART_STRIDE = PART_STRIDE;
module.exports.getChildFields = getChildFields;
module.exports.getTreeNodeTypes = getTreeNodeTypes;
module.exports.getTreeTables = getTreeTables;
