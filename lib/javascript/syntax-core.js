/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const memoize = require("../util/memoize");
const { Field, NODE_FIELDS, NodeType, Part } = require("./data");
const { isIdentifierChar, isIdentifierStart } = require("./syntax-tokenizer");

/** @import { EcmaVersion, EstreeEntry, EstreeFactory, EstreeInput, EstreeObjectOptions, EstreeSource, EstreeSourceItem, EstreeTarget, EstreeUnread, EstreeWriter, JavascriptPath, JavascriptPrintContext, JavascriptSourceType, JavascriptVisitors, LazyNodeOf, LazyObjectOf, LazySource, Literal, Range, TreeField, TreeNode, TreeNodeType, TreeTables, TreeTypeCode, TreeValue, ScopeLog } from "./syntax-parser.js" */
/** @import { Node as EstreeNode, Program as EstreeProgram } from "estree" */
/** @import { TypeScriptEstreeProgramInput } from "../../declarations/TypeScriptEstree.js" */
/** @import { EditedWalk } from "./syntax-editor.js" */
/** @import { EditContext, OpenedRun, VisitorFn } from "../util/SourceProcessor.js" */
/** @import LocConverter from "../util/LocConverter.js" */

// Read only by a `SourceProcessor` walk a visitor stops, which a parse never is.
const getHaltVisitors = memoize(() => require("../util/haltVisitors"));
const getLocConverter = memoize(() => require("../util/LocConverter"));
// Only a visitor's edit reads it, which a read-only walk never makes.
const getEditor = memoize(() => require("./syntax-editor"));
// Only what edits the tree reads it, which a build without a minifier never does.
const getTreeEdits = memoize(() => require("./syntax-tree-edits"));

/**
 * Only a copy run's visitor edits text, which no other run makes.
 * @returns {typeof import("../util/SourceProcessor").TextEdits} the edits a copy run records
 */
const getTextEdits = memoize(
	() => require("../util/SourceProcessor").TextEdits
);
const kRange = Symbol("range");
/**
 * A node's memoized range slot, which TypeScript 7 doesn't infer from `this[kRange] = value`.
 * @typedef {{ [kRange]?: Range }} RangeSlot
 */

// Marks import attributes parsed from the legacy `assert {...}` syntax.
// TODO in the next major release: remove the legacy `assert` keyword and every use of this marker
const LEGACY_ASSERT_ATTRIBUTES = Symbol("assert");

/**
 * Drop-in replacement for acorn's `Node` that materializes `loc` and `range`
 * on first access instead of allocating them during parsing. Most nodes never
 * get either read, which saves three objects and an array per node.
 */
class LazyLocNode {
	/**
	 * @param {i32} pos start offset
	 */
	constructor(pos) {
		this.type = "";
		this.start = pos;
		this.end = 0;
	}

	/**
	 * Memoized in a symbol slot - a plain store is far cheaper than making the
	 * property own via defineProperty, and the slot stays invisible to for-in,
	 * Object.keys and JSON.stringify. No `loc` is served at all - locations
	 * are derived from offsets via `JavascriptParser#getLocation`.
	 * @returns {Range} source range
	 */
	get range() {
		const slots = /** @type {RangeSlot} */ (this);
		const cached = slots[kRange];
		if (cached !== undefined) return cached;
		/** @type {Range} */
		const range = [this.start, this.end];
		return (slots[kRange] = range);
	}

	/**
	 * @param {Range} value source range
	 */
	set range(value) {
		/** @type {RangeSlot} */ (this)[kRange] = value;
	}
}

// A field of a `SyntaxTree` node holds a child node, a list of them, a string,
// a flag, a literal's value, or a string the node lacks while unset.
const FIELD_NODE = 0;
const FIELD_LIST = 1;
const FIELD_STRING = 2;
const FIELD_FLAG = 3;
const FIELD_VALUE = 4;
const FIELD_OPTIONAL = 5;

// The edition `ecmaVersion: "latest"` reads as, after every numbered one.
const LATEST_EDITION = 1e8;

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
 * @returns {TreeTables} the node types' flat tables
 */
const getTreeTables = () => {
	if (treeTables !== undefined) return treeTables;
	const types = getTreeNodeTypes();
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
	treeTables = {
		slotCounts,
		fieldSlots,
		partSlots,
		nameSlots,
		valueSlots,
		childFrom,
		childSlots
	};
	return treeTables;
};

/**
 * Reads the node types off `NODE_FIELDS` on first use, so a parse that never
 * builds a `SyntaxTree` allocates none of them.
 * @param {boolean=} typescript whether to lay out a full TypeScript tree, whose nodes hold more fields
 * @returns {(TreeNodeType | undefined)[]} every node type, by its `NodeType`
 */
const getTreeNodeTypes = () => {
	if (treeNodeTypes !== undefined) return treeNodeTypes;
	/**
	 * @type {Mutable<(TreeNodeType | undefined)[]>}
	 */
	const types = [undefined];
	const fieldCount = FIELD_STRIDE;
	const partCount = PART_STRIDE;
	for (const name of Object.keys(NODE_FIELDS)) {
		const spec = NODE_FIELDS[name];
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
	if (typescript) typeScriptNodeTypes = types;
	else treeNodeTypes = types;
	return types;
};

/**
 * A node `toEstreeObject` builds: ESTree's fields, with `range` read off its
 * offsets on first access, as the parser's own nodes serve it.
 */
class EstreeObject extends LazyLocNode {}

/**
 * @overload
 * @param {Borrowed<Uint8Array>} array the column to grow
 * @param {i32} capacity the length it needs at least
 * @param {i32} hint the length the last released tree needed
 * @returns {Uint8Array} a longer copy
 */
/**
 * @overload
 * @param {Borrowed<Uint16Array>} array the column to grow
 * @param {i32} capacity the length it needs at least
 * @param {i32} hint the length the last released tree needed
 * @returns {Uint16Array} a longer copy
 */
/**
 * @overload
 * @param {Borrowed<Int32Array>} array the column to grow
 * @param {i32} capacity the length it needs at least
 * @param {i32} hint the length the last released tree needed
 * @returns {Int32Array} a longer copy
 */
/**
 * @template {Int32Array | Uint16Array | Uint8Array} T
 * @param {Borrowed<T>} array the column to grow
 * @param {i32} capacity the length it needs at least
 * @param {i32} hint the length the last released tree needed
 * @returns {T} a copy holding at least `capacity` entries, which its callers
 * ask for only beyond the column's length
 */
const growColumn = (array, capacity, hint) => {
	/** @type {Mutable<T>} */
	// eslint-disable-next-line new-cap
	const copy = new /** @type {new (length: number) => T} */ (array.constructor)(
		Math.max(array.length * 2, capacity, hint, 64)
	);
	copy.set(array);
	return copy;
};

// Released columns all share these: growth replaces a column before any write.
const EMPTY_U8 = new Uint8Array(0);
const EMPTY_U16 = new Uint16Array(0);
const EMPTY_I32 = new Int32Array(0);
// WHY: as the CSS and HTML columns are, a released tree's columns are reused
// by the next tree up to this many nodes, and let go past it. Either way the
// next tree grows straight to what the last one needed rather than doubling.
const SHRINK_CAPACITY = 262144;
/** @type {SyntaxTree | null} */
let spareTree = null;

// A large tree's values, kept apart from its columns: regrown from empty each
// parse, an array this long costs more than all the tree's writes.
const SPARE_VALUES_CAPACITY = 262144;
/** @type {(TreeValue | undefined)[] | null} */
let spareValues = null;

/**
 * Hands a tree's new legacy `assert` set to its lazy objects, which read the
 * set the tree had when they were prepared.
 * @param {MutablyBorrowed<SyntaxTree>} tree the tree
 * @returns {CompiledAs<void, undefined>} nothing; compiled code skips it
 */
const shareLegacyAsserts = (tree) => {
	if (tree._lazySource !== undefined) {
		tree._lazySource.legacyAsserts = tree._legacyAsserts;
	}
};

/**
 * Keeps a large released tree's values array, cleared, for the next tree.
 * @param {MutablyBorrowed<SyntaxTree>} tree the tree
 * @returns {CompiledAs<void, undefined>} nothing; compiled code skips it
 */
const keepSpareValues = (tree) => {
	tree._values.fill(undefined, 0, tree._valueCount);
	spareValues = tree._values;
};

/**
 * Frees a large released tree's column buffers at once, where the engine can,
 * rather than when the tree object is collected.
 * @param {Borrowed<SyntaxTree>} tree the tree
 * @returns {CompiledAs<void, undefined>} nothing; compiled code skips it
 */
const freeColumnBuffers = (tree) => {
	const columns = [
		tree._types,
		tree._starts,
		tree._ends,
		tree._flags,
		tree._bases,
		tree._slots,
		tree._listStarts,
		tree._listLengths,
		tree._listItems
	];
	for (const column of columns) {
		const buffer =
			/** @type {ArrayBuffer & { transfer?: (length: number) => ArrayBuffer }} */ (
				column.buffer
			);
		if (typeof buffer.transfer === "function" && buffer.byteLength > 0) {
			buffer.transfer(0);
		}
	}
};

/**
 * Keeps a released tree, reset with its columns, for the next parse.
 * @param {MutablyBorrowed<SyntaxTree>} tree the tree
 * @returns {CompiledAs<void, undefined>} nothing; compiled code skips it
 */
const keepSpareTree = (tree) => {
	// one tree at most, which `takeSpareTree` hands to the next parse
	spareTree = tree;
};

/**
 * Takes the tree the last release kept, its columns and all.
 * @returns {CompiledAs<SyntaxTree | null, null>} the tree, null where none is kept
 */
const takeSpareTree = () => {
	const spare = spareTree;
	spareTree = null;
	return spare;
};

/**
 * Takes the values array a large tree's release kept.
 * @returns {CompiledAs<(TreeValue | undefined)[] | null, null>} the array, null where none is kept
 */
const takeSpareValues = () => {
	const values = spareValues;
	spareValues = null;
	return values;
};
// how many values a small tree's release clears in a loop rather than by `fill`
const SHORT_CLEAR_LENGTH = 1024;
let nodeGrowHint = 0;
let slotGrowHint = 0;
let listGrowHint = 0;
let listItemGrowHint = 0;
let valueGrowHint = 0;

/**
 * The source text of a literal another parser built without `raw`: its text
 * in the input where the offsets reach it, else the shortest text for its value.
 * @param {EstreeSource} literal the literal
 * @param {string} input the source its offsets point into
 * @param {i32} start where it starts
 * @param {i32} end where it ends
 * @returns {string} its raw text
 */
const literalRaw = (literal, input, start, end) => {
	if (end > start && end <= input.length) return input.slice(start, end);
	const { value, regex, bigint } =
		/** @type {{ value?: TreeValue, regex?: { pattern: string, flags: string }, bigint?: string }} */ (
			literal
		);
	if (regex !== undefined) return `/${regex.pattern}/${regex.flags}`;
	if (bigint !== undefined) return `${bigint}n`;
	return typeof value === "string" ? JSON.stringify(value) : String(value);
};

/**
 * Gives lazy objects a copy of the part of a tree's columns it used, so they
 * keep reading their nodes once the tree forgets them.
 * @param {Borrowed<SyntaxTree>} tree the tree
 * @param {LazySource} source the columns its objects read
 * @returns {boolean} whether the columns were copied, false where no object reads them
 */
const detachLazySource = (tree, source) => {
	// with no object made or reader pinned, a reader left parses the text again
	if (source.objects.length === 0 && source.firstNode === 0 && !source.pinned) {
		source.released = true;
		return false;
	}
	// WHY: one buffer for every column, so the copy allocates once where the
	// tree's columns, kept for the next tree, would cost an allocation each.
	// The 32-bit columns come first, which keeps the others aligned.
	const nodes = tree._nodeCount + 1;
	const slots = tree._slotTop;
	const lists = tree._listCount + 1;
	const items = tree._listItemTop;
	const words = nodes * 3 + slots + lists * 2 + items;
	const buffer = new ArrayBuffer(words * 4 + nodes * 3);
	let offset = 0;
	/**
	 * @param {Int32Array} column a 32-bit column
	 * @param {i32} length how much of it the tree used
	 * @returns {Int32Array} its copy in the buffer
	 */
	const copy32 = (column, length) => {
		const view = new Int32Array(buffer, offset, length);
		view.set(column.subarray(0, length));
		offset += length * 4;
		return view;
	};
	source.starts = copy32(tree._starts, nodes);
	source.ends = copy32(tree._ends, nodes);
	source.bases = copy32(tree._bases, nodes);
	source.slots = copy32(tree._slots, slots);
	source.listStarts = copy32(tree._listStarts, lists);
	source.listLengths = copy32(tree._listLengths, lists);
	source.listItems = copy32(tree._listItems, items);
	if (tree._typescript) {
		source.flags = tree._flags.slice(0, nodes);
	} else {
		const flags = new Uint16Array(buffer, offset, nodes);
		flags.set(tree._flags.subarray(0, nodes));
		source.flags = flags;
	}
	const types = new Uint8Array(buffer, offset + nodes * 2, nodes);
	types.set(tree._types.subarray(0, nodes));
	source.types = types;
	source.values = tree._values.slice(0, tree._valueCount);
	return true;
};

/**
 * The id `addEstree` wrote a visited child as, `0` for one it skipped.
 * @param {Int32Array} idAt each visited object's id
 * @param {number} ref the child's index among the visited, `-1` when skipped
 * @returns {number} the child's id
 */
const idOfRef = (idAt, ref) => (ref < 0 ? 0 : idAt[ref]);

// how deep the compiled writer recurses before an iterative write takes the subtree
const ESTREE_WRITER_DEPTH = 1000;
// where a long object of `toEstreeObject` keeps its source and its node
const ESTREE_SOURCE = Symbol("estreeSource");
const ESTREE_NODE = Symbol("estreeNode");

// by layout, JavaScript's first, each writer before its copying one
/** @type {(EstreeWriter | undefined)[]} */
const estreeWriters = [undefined, undefined, undefined, undefined];

// by layout, JavaScript's first
/** @type {(EstreeUnread | undefined)[]} */
const estreeUnreadChecks = [undefined, undefined];

/**
 * Run the unread check a layout's copying ESTree writer handed over.
 * @param {EstreeProgram | TypeScriptEstreeProgramInput} program a program's object of `toEstreeObject`
 * @param {LazySource[]} sources the sources a tree's objects read
 * @param {boolean} typescript whether they hold TypeScript's fields too
 * @returns {number} the program's node where nothing read or changed its object, else `0`
 */
const estreeUnreadNode = (program, sources, typescript) => {
	getEstreeWriter(true, typescript);
	return /** @type {EstreeUnread} */ (estreeUnreadChecks[typescript ? 1 : 0])(
		program,
		sources
	);
};

// the getters of the child fields of `toEstreeObject`'s long objects
/** @type {WeakSet<() => EstreeObject | (EstreeObject | null)[] | null>} */
const estreeAccessors = new WeakSet();

/**
 * Compiles, on first use, `addEstree`'s writer: per node type, a function
 * reading its fields by name and writing its children before itself, giving
 * the ids the two-pass write gives without listing the visited objects.
 * @param {boolean} copying whether it copies an unread long object of `toEstreeObject` off its source, for a root that is one
 * @param {boolean} typescript whether the tree it writes holds TypeScript's fields too
 * @returns {EstreeWriter} the writer
 */
const getEstreeWriter = (copying, typescript) => {
	const index = (typescript ? 2 : 0) + (copying ? 1 : 0);
	const cached = estreeWriters[index];
	if (cached !== undefined) return cached;
	const types = getTreeNodeTypes(typescript);
	/** @type {string[]} */
	const code = [];
	/** @type {string[]} */
	const table = [];
	// each child site's last type and its writer
	let sites = 0;
	/**
	 * @param {string} value the child object
	 * @returns {string} the expression writing it through its site's cache
	 */
	const writeChild = (value) => {
		const site = sites++;
		return `((n = ${value}.type) === k${site} ? w${site} : (w${site} = writerOf(k${site} = n)))(t, ${value}, input, skip, d)`;
	};
	// the edition from which `toEstreeObject`'s objects hold every field
	let fullEdition = 0;
	for (let type = 0; type < types.length; type++) {
		const descriptor = types[type];
		if (descriptor === undefined) continue;
		const { name, fields } = descriptor;
		/** @type {string[]} */
		const children = [];
		/** @type {string[]} */
		const writes = [];
		// the same writes read off the columns of an object's source
		/** @type {string[]} */
		const copyChildren = [];
		/** @type {string[]} */
		const copyWrites = [];
		// what an unread long object still holds as it was made
		/** @type {string[]} */
		const kept = [];
		for (let f = 0; f < fields.length; f++) {
			const field = fields[f];
			const key = JSON.stringify(field.name);
			const slot = `slots[base + ${field.slot}]`;
			const from = `(c = s.slots[s.bases[from] + ${field.slot}])`;
			const value = `${from} === 0 ? null : s.values[c - 1]`;
			if (field.edition > fullEdition) fullEdition = field.edition;
			switch (field.kind) {
				case FIELD_NODE:
					children.push(
						`v = o[${key}]; const c${f} = typeof v === "number" ? v : v && typeof v === "object" ? ${writeChild(
							"v"
						)} : 0;`
					);
					copyChildren.push(
						`const c${f} = ${from} === 0 ? 0 : copyChild(t, s, c, input, skip, d);`
					);
					writes.push(`${slot} = c${f};`);
					copyWrites.push(`${slot} = c${f};`);
					kept.push(`ownAccessor(o, ${key})`);
					break;
				case FIELD_LIST: {
					// a list's ids wait on the stack until its node is written
					children.push(
						`v = o[${key}]; const l${f} = sp; if (v !== undefined) for (let i = 0; i < v.length; i++) { const item = v[i]; push(typeof item === "number" ? item : item !== null && typeof item === "object" ? ${writeChild(
							"item"
						)} : 0); } const n${f} = sp - l${f};`
					);
					copyChildren.push(
						`const l${f} = sp; { const list = s.slots[s.bases[from] + ${field.slot}], at = s.listStarts[list], length = s.listLengths[list]; for (let i = 0; i < length; i++) { const item = s.listItems[at + i]; push(item === 0 ? 0 : copyChild(t, s, item, input, skip, d)); } } const n${f} = sp - l${f};`
					);
					const write = `{ const list = t._openList(n${f}); ${slot} = list; const items = t._listItems; const at = t._listStarts[list]; for (let i = 0; i < n${f}; i++) items[at + i] = stack[l${f} + i]; }`;
					writes.push(write);
					copyWrites.push(write);
					// a list once read is an array a plugin may have changed
					kept.push(
						`(${from} === 0 || s.lists === undefined || s.lists[c] === undefined) && ownAccessor(o, ${key})`
					);
					break;
				}
				case FIELD_FLAG:
					writes.push(`if (o[${key}]) t._flags[node] |= ${field.slot};`);
					copyWrites.push(
						`if ((s.flags[from] & ${field.slot}) !== 0) t._flags[node] |= ${field.slot};`
					);
					kept.push(`o[${key}] === ((s.flags[from] & ${field.slot}) !== 0)`);
					break;
				case FIELD_OPTIONAL:
					writes.push(
						`v = o[${key}]; ${slot} = v !== undefined ? t.addValue(v) : 0;`
					);
					copyWrites.push(
						`v = ${from} === 0 ? undefined : s.values[c - 1]; ${slot} = v !== undefined ? t.addValue(v) : 0;`
					);
					kept.push(
						`o[${key}] === (${from} === 0 ? undefined : s.values[c - 1])`
					);
					break;
				default: {
					const read =
						name === "Literal" && field.name === "raw"
							? "(o.raw === undefined ? literalRaw(o, input, start, end) : o.raw)"
							: `o[${key}]`;
					writes.push(
						field.kind === FIELD_VALUE
							? `${slot} = t.addValue(${read});`
							: `v = ${read}; ${slot} = v !== null ? t.addValue(v) : 0;`
					);
					copyWrites.push(
						field.kind === FIELD_VALUE
							? `${slot} = t.addValue(${value});`
							: `v = ${value}; ${slot} = v !== null ? t.addValue(v) : 0;`
					);
					kept.push(`o[${key}] === (${value})`);
				}
			}
		}
		if (descriptor.byName.has("attributes")) {
			// TODO in the next major release: remove the legacy `assert` keyword and these marks
			writes.push(
				"v = o.attributes; if (v !== undefined && v[legacyAssert]) t.markLegacyAssert(node);"
			);
			copyWrites.push(
				"if (s.legacyAsserts !== undefined && s.legacyAsserts.has(from)) t.markLegacyAssert(node);"
			);
		}
		// each write leaves the stack as it found it, so only a list moves it
		const lists = fields.some((field) => field.kind === FIELD_LIST);
		// every slot is written, so the record needs no clearing first
		const copy = copying
			? `const s = o[$source]; if (s !== undefined && s.typescript === ${typescript} && s.edition >= fullEdition && !s.edited && unread${type}(o, s, o[$node])) return copy${type}(t, s, o[$node], input, skip, d); `
			: "";
		code.push(
			`function write${type}(t, o, input, skip, d) { ${copy}if (d > depthLimit) return t._addEstreeInOrder(o, input, skip); d++;${
				lists ? " const s0 = sp;" : ""
			} let v, n; ${children.join(
				" "
			)} let start = o.start; let end = o.end; if (typeof start !== "number" || typeof end !== "number") { const range = o.range; if (typeof start !== "number") start = range !== undefined ? range[0] : 0; if (typeof end !== "number") end = range !== undefined ? range[1] : 0; } const node = t._allocate(${type}, start, end, ${
				descriptor.slotCount
			}); const base = t._bases[node]; const slots = t._slots; ${writes.join(
				" "
			)} if (t._recordOriginals) t._originals[node] = o;${
				lists ? " sp = s0;" : ""
			} return node; }`
		);
		table.push(name);
		if (!copying) continue;
		code.push(
			`function copy${type}(t, s, from, input, skip, d) { if (d > depthLimit) return t._addEstreeInOrder(s.factory(s, from), input, skip); d++;${
				lists ? " const s0 = sp;" : ""
			} let v, c = 0; ${copyChildren.join(
				" "
			)} const start = s.starts[from], end = s.ends[from]; const node = t._allocate(${type}, start, end, ${
				descriptor.slotCount
			}); const base = t._bases[node]; const slots = t._slots; ${copyWrites.join(
				" "
			)}${lists ? " sp = s0;" : ""} return node; }`,
			`copiers[${type}] = copy${type};`,
			`function unread${type}(o, s, from) { let c = 0; return s.types[from] === ${type} && o.start === s.starts[from] && o.end === s.ends[from]${kept
				.map((check) => ` && ${check}`)
				.join("")}; }`,
			`unreadChecks[${type}] = unread${type};`
		);
	}
	/** @type {string[]} */
	const siteCaches = [];
	for (let site = 0; site < sites; site++) {
		siteCaches.push(`k${site} = null, w${site} = unknown`);
	}
	const entries = table
		.map(
			(name) =>
				`\t[${JSON.stringify(name)}, write${
					NodeType[/** @type {keyof typeof NodeType} */ (name)]
				}],`
		)
		.join("\n");
	const writer = /** @type {EstreeWriter} */ (
		// eslint-disable-next-line no-new-func
		new Function(
			"literalRaw",
			"legacyAssert",
			"depthLimit",
			"$source",
			"$node",
			"fullEdition",
			"copyingWriter",
			"accessors",
			"getOwnPropertyDescriptor",
			"setUnread",
			`"use strict";
let stack = new Int32Array(1024);
let sp = 0;
function push(id) {
	if (sp === stack.length) { const grown = new Int32Array(sp * 2); grown.set(stack); stack = grown; }
	stack[sp++] = id;
}
${
	copying
		? `// WHY: a long object of \`toEstreeObject\` that was never read nor assigned
// holds what its source's columns do: its subtree is copied off them, and a
// node there whose object was made is written from that object instead.
const copiers = [];
const unreadChecks = [];
// a plugin's \`delete\` or \`Object.defineProperty\` replaces a child's accessor
// without its setter: such a field no longer reads off the columns
function ownAccessor(o, key) {
	const descriptor = getOwnPropertyDescriptor(o, key);
	return descriptor !== undefined && accessors.has(descriptor.get);
}
function copyChild(t, s, node, input, skip, d) {
	let o = s.objects.length !== 0 ? s.objects[node] : node === s.firstNode ? s.first : undefined;
	if (o === undefined && s.originals !== undefined) o = s.originals[node];
	if (o !== undefined) return writerOf(o.type)(t, o, input, skip, d);
	return copiers[s.types[node]](t, s, node, input, skip, d);
}`
		: ""
}
${code.join("\n")}
const writers = new Map([
${entries}
]);
function unknown(t, o, input, skip) {
	if (skip) return 0;
	throw new Error("Unknown node type " + o.type);
}
function writerOf(type) {
	const write = writers.get(type);
	return write === undefined ? unknown : write;
}
// WHY: a site reads one type nearly always, so reading it there keeps the
// load monomorphic, and a site's last writer saves the lookup by name.
let ${siteCaches.join(", ")};
${
	copying
		? `setUnread(function (root, sources) {
	const s = root[$source];
	if (!sources.includes(s) || s.first !== root || s.objects.length !== 0 || s.lists !== undefined || s.edition < fullEdition || s.edited) return 0;
	const from = root[$node];
	return s.types[from] === ${NodeType.Program} && unreadChecks[${NodeType.Program}](root, s, from) ? from : 0;
});`
		: ""
}
return function writeEstree(t, root, input, skip) {
	const write = writers.get(root.type);
	if (write === undefined) throw new Error("Unknown node type " + root.type);
	${
		copying
			? ""
			: "if (!t._recordOriginals && root[$source] !== undefined) return copyingWriter()(t, root, input, skip);"
	}
	sp = 0;
	return write(t, root, input, skip, 0);
};`
		)(
			literalRaw,
			LEGACY_ASSERT_ATTRIBUTES,
			ESTREE_WRITER_DEPTH,
			ESTREE_SOURCE,
			ESTREE_NODE,
			fullEdition,
			() => getEstreeWriter(true, typescript),
			estreeAccessors,
			Object.getOwnPropertyDescriptor,
			/**
			 * @param {EstreeUnread} unread the check
			 */
			(unread) => {
				estreeUnreadChecks[typescript ? 1 : 0] = unread;
			}
		)
	);
	estreeWriters[index] = writer;
	return writer;
};

/** @type {readonly number[]} */
const EMPTY_POSITIONS = Object.freeze([]);

// `findNode`'s stack, shared by every walk, and where the innermost one's
// stacked nodes end.
/** @type {number[]} */
const findStack = [];
let findStackTop = 0;

/**
 * A JavaScript syntax tree held as a struct of arrays: a node is an integer
 * id from 1, `0` is no node, and it reads as the CSS and HTML paths do.
 * @experimental exposed as `webpack.javascript.syntax.parser.SyntaxTree`; unstable API
 * @implements {Shared}
 */
class SyntaxTree {
	/**
	 * @param {boolean=} typescript whether its nodes hold TypeScript's fields too
	 */
	constructor(typescript = false) {
		this._nodeCount = 0;
		/** @type {Uint8Array} */
		this._types = EMPTY_U8;
		/** @type {Int32Array} */
		this._starts = EMPTY_I32;
		/** @type {Int32Array} */
		this._ends = EMPTY_I32;
		/** @type {Uint16Array | Int32Array} */
		this._flags = typescript ? EMPTY_I32 : EMPTY_U16;
		/** @type {Int32Array} */
		this._bases = EMPTY_I32;
		/** @type {Int32Array} */
		this._slots = EMPTY_I32;
		this._slotTop = 0;
		/** @type {Int32Array} */
		this._listStarts = EMPTY_I32;
		/** @type {Int32Array} */
		this._listLengths = EMPTY_I32;
		this._listCount = 0;
		/** @type {Int32Array} */
		this._listItems = EMPTY_I32;
		this._listItemTop = 0;
		// The slot `set` gave the newest list, which it alone holds, else -1.
		this._newestListSlot = -1;
		const spare = takeSpareTree();
		if (spare !== null) {
			this._types = spare._types;
			this._starts = spare._starts;
			this._ends = spare._ends;
			this._flags = spare._flags;
			this._bases = spare._bases;
			this._slots = spare._slots;
			this._listStarts = spare._listStarts;
			this._listLengths = spare._listLengths;
			this._listItems = spare._listItems;
		}
		// past the spare's capacity, values start at the length the last tree
		// needed, as its columns grow straight to theirs
		const values = takeSpareValues();
		/** @type {(TreeValue | undefined)[]} */
		this._values =
			spare !== null
				? spare._values
				: values !== null
					? values
					: valueGrowHint > SPARE_VALUES_CAPACITY
						? // eslint-disable-next-line unicorn/no-new-array
							new Array(valueGrowHint)
						: [];
		this._valueCount = 0;
		// the objects `toEstreeObject` builds, one source per set of options
		/** @type {LazySource[] | undefined} */
		this._estreeSources = undefined;
		/** @type {ScopeLog | null} what a parse with `scopes` saw of names and scopes */
		this._scopeLog = null;
		// the objects an outside parser or a plugin wrote, served for their nodes
		/** @type {EstreeInput[] | undefined} */
		this._originals = undefined;
		// the way back from an original to its node, built on its first lookup
		/** @type {WeakMap<EstreeInput, number> | undefined} */
		this._originalIds = undefined;
		// the last node `_originalIds` maps
		this._originalIdsTop = 0;
		this._recordOriginals = false;
		/** @type {LazySource | undefined} */
		this._lazySource = undefined;
		// the lazy objects' columns a release handed over, read by a later `estree`
		/** @type {LazySource | undefined} */
		this._releasedSource = undefined;
		// the imports and exports whose attributes the legacy `assert` keyword opens
		/** @type {Set<number> | undefined} */
		this._legacyAsserts = undefined;
		// where a module's text reads `<!--` as operators
		/** @type {number[] | undefined} */
		this._htmlOpensAsOperators = undefined;
		// how to parse the same text into the same nodes again, and how many
		// nodes that parse makes: an evaluation reads one after the release
		/** @type {(() => SyntaxTree) | undefined} */
		this._rebuild = undefined;
		this._rebuildCount = 0;
		// Whether every child has a lower id than its parent, as a parse writes.
		this._childrenFirst = true;
		// the edition the source was read at: objects lack the later fields
		this._edition = LATEST_EDITION;
		const tables = getTreeTables();
		/** @type {RawPointer<Int8Array>} */
		this._slotCounts = tables.slotCounts;
		/** @type {RawPointer<Int8Array>} */
		this._fieldSlots = tables.fieldSlots;
		/** @type {RawPointer<Int8Array>} */
		this._partSlots = tables.partSlots;
		/** @type {RawPointer<Int8Array>} */
		this._nameSlots = tables.nameSlots;
		/** @type {RawPointer<Int8Array>} */
		this._valueSlots = tables.valueSlots;
		/** @type {RawPointer<Int16Array>} */
		this._childFrom = tables.childFrom;
		/** @type {RawPointer<Int8Array>} */
		this._childSlots = tables.childSlots;
		this._fieldStride = FIELD_STRIDE;
		this._partStride = PART_STRIDE;
	}

	/**
	 * Hands the columns back once nothing reads the tree: the next tree reuses
	 * small ones, and a large one's ArrayBuffers are freed at once, where they
	 * would otherwise outlast the parse into the work after it.
	 * @returns {void}
	 */
	release() {
		nodeGrowHint = this._nodeCount + 1;
		slotGrowHint = this._slotTop;
		listGrowHint = this._listCount + 1;
		listItemGrowHint = this._listItemTop;
		valueGrowHint = this._valueCount;
		this._detachLazySource(true);
		this._detachEstreeSources();
		this._originals = undefined;
		this._originalIds = undefined;
		this._originalIdsTop = 0;
		if (this._types.length > SHRINK_CAPACITY) {
			if (this._values.length <= SPARE_VALUES_CAPACITY) {
				keepSpareValues(this);
			}
			freeColumnBuffers(this);
		} else if (spareTree === null && this._types.length > 0) {
			// the next tree overwrites them, but they would keep this source alive;
			// a loop clears a short run for less than `fill`'s call costs
			/** @type {MutablyBorrowed<(TreeValue | undefined)[]>} */
			const values = this._values;
			const valueCount = this._valueCount;
			if (valueCount > SHORT_CLEAR_LENGTH) {
				values.fill(undefined, 0, valueCount);
			} else {
				for (let i = 0; i < valueCount; i++) values[i] = undefined;
			}
			// WHY: the tree itself is kept for the next parse, columns and all, as
			// making a tree costs more than a small module's writes. Its lazy
			// objects read their own copy, so it serves none of them any more.
			this._releasedSource = undefined;
			this._rebuild = undefined;
			this._nodeCount = 0;
			this._slotTop = 0;
			this._listCount = 0;
			this._listItemTop = 0;
			this._valueCount = 0;
			this._scopeLog = null;
			this._legacyAsserts = undefined;
			this._htmlOpensAsOperators = undefined;
			this._childrenFirst = true;
			this._edition = LATEST_EDITION;
			keepSpareTree(this);
			return;
		}
		this._nodeCount = 0;
		this._types = EMPTY_U8;
		this._starts = EMPTY_I32;
		this._ends = EMPTY_I32;
		this._flags = this._typescript ? EMPTY_I32 : EMPTY_U16;
		this._bases = EMPTY_I32;
		this._slots = EMPTY_I32;
		this._slotTop = 0;
		this._listStarts = EMPTY_I32;
		this._listLengths = EMPTY_I32;
		this._listCount = 0;
		this._listItems = EMPTY_I32;
		this._listItemTop = 0;
		this._values = [];
		this._valueCount = 0;
		this._scopeLog = null;
		this._legacyAsserts = undefined;
		this._htmlOpensAsOperators = undefined;
		this._rebuild = undefined;
		this._edition = LATEST_EDITION;
	}

	/**
	 * Forgets every node, keeping the columns for the next tree.
	 * @returns {void}
	 */
	reset() {
		this._detachLazySource(false);
		this._detachEstreeSources();
		this._releasedSource = undefined;
		this._rebuild = undefined;
		this._legacyAsserts = undefined;
		this._htmlOpensAsOperators = undefined;
		this._nodeCount = 0;
		this._slotTop = 0;
		this._listCount = 0;
		this._listItemTop = 0;
		this._values.length = 0;
		this._valueCount = 0;
		this._scopeLog = null;
		this._childrenFirst = true;
		this._edition = LATEST_EDITION;
	}

	/**
	 * @param {i32} type the node's `NodeType`
	 * @param {i32} start where it starts
	 * @param {i32} end where it ends
	 * @returns {number} the new node
	 */
	add(type, start, end) {
		const slotCount = this._slotCounts[type];
		if (!(slotCount >= 0)) {
			throw new Error(`Unknown node type ${type}`);
		}
		const node = this._allocate(type, start, end, slotCount);
		const base = this._bases[node];
		this._slots.fill(0, base, base + slotCount);
		return node;
	}

	/**
	 * Takes the next node and room for its record, whose slots the caller
	 * writes: a reset tree's columns still hold the last tree's.
	 * @param {i32} type the node's `NodeType`
	 * @param {i32} start where it starts
	 * @param {i32} end where it ends
	 * @param {number} slotCount how many slots its record takes
	 * @returns {number} the new node
	 */
	_allocate(type, start, end, slotCount) {
		const node = ++this._nodeCount;
		if (node >= this._types.length) this._growNodeColumns(node + 1);
		const base = this._slotTop;
		const top = base + slotCount;
		this._slotTop = top;
		if (top > this._slots.length) {
			this._slots = growColumn(this._slots, top, slotGrowHint);
		}
		this._types[node] = type;
		this._starts[node] = start;
		this._ends[node] = end;
		this._flags[node] = 0;
		this._bases[node] = base;
		return node;
	}

	/**
	 * @param {i32} capacity how many nodes the columns hold at least
	 * @returns {void}
	 */
	_growNodeColumns(capacity) {
		this._types = growColumn(this._types, capacity, nodeGrowHint);
		this._starts = growColumn(this._starts, capacity, nodeGrowHint);
		this._ends = growColumn(this._ends, capacity, nodeGrowHint);
		this._flags = growColumn(this._flags, capacity, nodeGrowHint);
		this._bases = growColumn(this._bases, capacity, nodeGrowHint);
	}

	/**
	 * Sets one field of a node: a child node, an array of them for a list,
	 * `0` or null where ESTree has null.
	 * @param {i32} node the node
	 * @param {string} name the field's ESTree name
	 * @param {number | (number | null)[] | TreeValue | undefined} value what it holds
	 * @returns {void}
	 */
	set(node, name, value) {
		const descriptor = /** @type {TreeNodeType} */ (
			getTreeNodeTypes(this._typescript)[this._types[node]]
		);
		const at = descriptor.byName.get(name);
		if (at === undefined) {
			throw new Error(`${descriptor.name} has no field ${name}`);
		}
		const field = descriptor.fields[at];
		const index = this._bases[node] + field.slot;
		switch (field.kind) {
			case FIELD_NODE:
				this._slots[index] = value === null ? 0 : /** @type {number} */ (value);
				if (/** @type {number} */ (value) > node) this._childrenFirst = false;
				break;
			case FIELD_LIST: {
				const items = /** @type {(number | null)[]} */ (value);
				const list = this._listCount;
				// Set again, the newest list takes the items where it is, as a
				// list joined into item by item would copy every earlier one.
				if (
					this._newestListSlot === index &&
					list !== 0 &&
					this._slots[index] === list
				) {
					const start = this._listStarts[list];
					const top = start + items.length;
					if (top > this._listItems.length) {
						this._listItems = growColumn(
							this._listItems,
							top,
							listItemGrowHint
						);
					}
					for (let i = 0; i < items.length; i++) {
						const item = items[i];
						this._listItems[start + i] = item === null ? 0 : item;
					}
					this._listLengths[list] = items.length;
					this._listItemTop = top;
				} else {
					this._slots[index] = this._addList(items);
					this._newestListSlot = index;
				}
				for (let i = 0; this._childrenFirst && i < items.length; i++) {
					if (/** @type {number} */ (items[i]) > node) {
						this._childrenFirst = false;
					}
				}
				break;
			}
			case FIELD_FLAG:
				if (value) this._flags[node] |= field.slot;
				else this._flags[node] &= ~field.slot;
				break;
			default:
				// A value's slot is its index in `_values` plus one, `0` for none.
				this._slots[index] =
					(field.kind === FIELD_OPTIONAL && value === undefined) ||
					(field.kind !== FIELD_VALUE && value === null)
						? 0
						: this.addValue(/** @type {TreeValue | undefined} */ (value));
		}
	}

	/**
	 * Writes a node from its record, each slot a child node, a list from
	 * `addList` or a value from `addValue`, `0` or left out for none.
	 * @template {string} [T=string]
	 * @param {TreeTypeCode<T> | number} type the node's `NodeType`
	 * @param {i32} start where it starts
	 * @param {i32} end where it ends
	 * @param {i32} flags its `Flag` bits
	 * @param {(number | null)=} slot0 its record's first slot
	 * @param {(number | null)=} slot1 the second
	 * @param {(number | null)=} slot2 the third
	 * @param {(number | null)=} slot3 the fourth
	 * @returns {TreeNode<T>} the new node
	 */
	addNode(type, start, end, flags, slot0, slot1, slot2, slot3) {
		const count = this._slotCounts[type];
		// `_allocate`, spelled out for the node every production writes
		const node = ++this._nodeCount;
		if (node >= this._types.length) this._growNodeColumns(node + 1);
		const base = this._slotTop;
		const top = base + count;
		this._slotTop = top;
		if (top > this._slots.length) {
			this._slots = growColumn(this._slots, top, slotGrowHint);
		}
		this._types[node] = type;
		this._starts[node] = start;
		this._ends[node] = end;
		this._bases[node] = base;
		/** @type {MutablyBorrowed<Int32Array>} */
		const slots = this._slots;
		if (count > 0) {
			slots[base] = /** @type {number} */ (slot0) | 0;
			if (count > 1) {
				slots[base + 1] = /** @type {number} */ (slot1) | 0;
				if (count > 2) {
					slots[base + 2] = /** @type {number} */ (slot2) | 0;
					if (count > 3) slots[base + 3] = /** @type {number} */ (slot3) | 0;
				}
			}
		}
		this._flags[node] = flags;
		return /** @type {TreeNode<T>} */ (node);
	}

	/**
	 * `addNode` for a node whose record holds no slot, as `this`.
	 * @template {string} [T=string]
	 * @param {TreeTypeCode<T> | number} type the node's `NodeType`
	 * @param {i32} start where it starts
	 * @param {i32} end where it ends
	 * @param {i32} flags its flags
	 * @returns {TreeNode<T>} the new node
	 */
	addNode0(type, start, end, flags) {
		const node = ++this._nodeCount;
		if (node >= this._types.length) this._growNodeColumns(node + 1);
		this._types[node] = type;
		this._starts[node] = start;
		this._ends[node] = end;
		this._bases[node] = this._slotTop;
		this._flags[node] = flags;
		return /** @type {TreeNode<T>} */ (node);
	}

	/**
	 * `addNode` for a node whose record holds two slots, as a member
	 * expression or a call does, written without reading its slot count.
	 * @template {string} [T=string]
	 * @param {TreeTypeCode<T> | number} type the node's `NodeType`
	 * @param {i32} start where it starts
	 * @param {i32} end where it ends
	 * @param {i32} flags its flags
	 * @param {number} slot0 its first slot
	 * @param {number} slot1 its second slot
	 * @returns {TreeNode<T>} the new node
	 */
	addNode2(type, start, end, flags, slot0, slot1) {
		const node = ++this._nodeCount;
		if (node >= this._types.length) this._growNodeColumns(node + 1);
		const base = this._slotTop;
		const top = base + 2;
		this._slotTop = top;
		if (top > this._slots.length) {
			this._slots = growColumn(this._slots, top, slotGrowHint);
		}
		this._types[node] = type;
		this._starts[node] = start;
		this._ends[node] = end;
		this._bases[node] = base;
		this._flags[node] = flags;
		/** @type {MutablyBorrowed<Int32Array>} */
		const slots = this._slots;
		slots[base] = slot0;
		slots[base + 1] = slot1;
		return /** @type {TreeNode<T>} */ (node);
	}

	/**
	 * `addNode` for a literal, its value and raw text written in place, as a
	 * parse writes one for every string and number.
	 * @param {i32} start where it starts
	 * @param {i32} end where it ends
	 * @param {TreeValue} value its value
	 * @param {string} raw its source text
	 * @returns {TreeNode<"Literal">} the new node
	 */
	addLiteralNode(start, end, value, raw) {
		const node = ++this._nodeCount;
		if (node >= this._types.length) this._growNodeColumns(node + 1);
		const base = this._slotTop;
		this._slotTop = base + 2;
		if (base + 2 > this._slots.length) {
			this._slots = growColumn(this._slots, base + 2, slotGrowHint);
		}
		const count = this._valueCount;
		/** @type {MutablyBorrowed<(TreeValue | undefined)[]>} */
		const values = this._values;
		values[count] = value;
		values[count + 1] = raw;
		this._valueCount = count + 2;
		this._types[node] = NodeType.Literal;
		this._starts[node] = start;
		this._ends[node] = end;
		this._bases[node] = base;
		this._flags[node] = 0;
		/** @type {MutablyBorrowed<Int32Array>} */
		const slots = this._slots;
		slots[base] = count + 1;
		slots[base + 1] = count + 2;
		return /** @type {TreeNode<"Literal">} */ (node);
	}

	/**
	 * `addNode` for a node whose record is one value, as an identifier's name.
	 * @template {string} [T=string]
	 * @param {TreeTypeCode<T> | number} type the node's `NodeType`
	 * @param {i32} start where it starts
	 * @param {i32} end where it ends
	 * @param {TreeValue} value its value
	 * @returns {TreeNode<T>} the new node
	 */
	addValueNode(type, start, end, value) {
		const node = ++this._nodeCount;
		if (node >= this._types.length) this._growNodeColumns(node + 1);
		const base = this._slotTop;
		this._slotTop = base + 1;
		if (base >= this._slots.length) {
			this._slots = growColumn(this._slots, base + 1, slotGrowHint);
		}
		const count = this._valueCount;
		this._values[count] = value;
		this._valueCount = count + 1;
		this._types[node] = type;
		this._starts[node] = start;
		this._ends[node] = end;
		this._bases[node] = base;
		this._flags[node] = 0;
		this._slots[base] = count + 1;
		return /** @type {TreeNode<T>} */ (node);
	}

	/**
	 * @param {TreeValue | undefined} value a string, a literal's value or a template element's
	 * @returns {number} the slot that holds it
	 */
	addValue(value) {
		const count = this._valueCount;
		this._values[count] = value;
		return (this._valueCount = count + 1);
	}

	/**
	 * Takes back the last node written, an identifier whose name is the last
	 * value written, so the tree reads as if it never was.
	 * @param {i32} node the last node
	 * @returns {void}
	 */
	_dropLast(node) {
		const base = this._bases[node];
		this._valueCount = this._slots[base] - 1;
		this._slotTop = base;
		this._nodeCount = node - 1;
	}

	/**
	 * @param {Borrowed<number[]>} items the list's nodes, `0` for a hole
	 * @param {i32} count how many of them it holds
	 * @returns {number} the list, from 1
	 */
	addList(items, count) {
		const list = this._openList(count);
		/** @type {MutablyBorrowed<Int32Array>} */
		const listItems = this._listItems;
		const start = this._listStarts[list];
		for (let i = 0; i < count; i++) listItems[start + i] = items[i];
		return list;
	}

	/**
	 * Replaces `removeCount` items of a node's list field from `index` with
	 * `items`, in place where the list shrinks or ends the item column.
	 * @param {i32} node the node
	 * @param {i32} field the `Field`, a list of the node's type
	 * @param {i32} index the first item replaced
	 * @param {number} removeCount how many items go
	 * @param {number[]} items what takes their place, `0` for a hole
	 * @returns {void}
	 */
	spliceList(node, field, index, removeCount, items) {
		const at =
			this._bases[node] +
			(this._fieldSlots[this._types[node] * FIELD_STRIDE + field] >> 1);
		let list = this._slots[at];
		const length = list === 0 ? 0 : this._listLengths[list];
		const grown = length - removeCount + items.length;
		let start = list === 0 ? 0 : this._listStarts[list];
		if (list === 0 || grown > length) {
			// A list ending the column grows where it is, so a run of inserts
			// into one list moves it once.
			if (list !== 0 && start + length === this._listItemTop) {
				this._listItemTop = start + grown;
				if (this._listItemTop > this._listItems.length) {
					this._listItems = growColumn(
						this._listItems,
						this._listItemTop,
						listItemGrowHint
					);
				}
			} else {
				const moved = this._openList(grown);
				const to = this._listStarts[moved];
				this._listItems.copyWithin(to, start, start + length);
				list = moved;
				start = to;
				this._slots[at] = list;
			}
		}
		const listItems = this._listItems;
		listItems.copyWithin(
			start + index + items.length,
			start + index + removeCount,
			start + length
		);
		for (let i = 0; i < items.length; i++) {
			listItems[start + index + i] = items[i];
		}
		this._listLengths[list] = grown;
	}

	/**
	 * Places nodes the editor parsed at one offset of the input, so a node
	 * written nowhere in it starts and ends where it was put.
	 * @param {number} first the first node
	 * @param {number} last the last node
	 * @param {i32} offset where they stand
	 * @returns {void}
	 */
	place(first, last, offset) {
		this._starts.fill(offset, first, last + 1);
		this._ends.fill(offset, first, last + 1);
	}

	/**
	 * @returns {number} how many nodes the tree holds, ids `1` to it
	 */
	get size() {
		return this._nodeCount;
	}

	/**
	 * Retypes a node whose record the new type reads the same, as an
	 * expression the parser then reads as a pattern.
	 * @param {i32} node the node
	 * @param {i32} type its new `NodeType`
	 * @returns {void}
	 */
	setType(node, type) {
		this._types[node] = type;
	}

	/**
	 * Retypes a node whose record the new type lays out otherwise, as a `while`
	 * turned into a `for`: it keeps its id and gets an empty record of the new type.
	 * @experimental `javascript.syntax` tree; unstable API
	 * @param {i32} node the node
	 * @param {i32} type its new `NodeType`
	 * @returns {void}
	 */
	setTypeEmpty(node, type) {
		const slotCount = this._slotCounts[type];
		const base = this._slotTop;
		const top = base + slotCount;
		this._slotTop = top;
		if (top > this._slots.length) {
			this._slots = growColumn(this._slots, top, slotGrowHint);
		}
		this._slots.fill(0, base, top);
		this._types[node] = type;
		this._bases[node] = base;
		this._flags[node] = 0;
	}

	/**
	 * Puts another node where one a node holds stands.
	 * @experimental `javascript.syntax` tree; unstable API
	 * @param {number} node the node
	 * @param {number} child what it holds
	 * @param {number} other what stands there instead
	 * @returns {void}
	 */
	replaceChild(node, child, other) {
		getTreeEdits().replaceChild(this, node, child, other);
	}

	/**
	 * Puts other nodes where nodes stand, in every record holding one.
	 * @experimental `javascript.syntax` tree; unstable API
	 * @param {Map<number, number>} written by node, what stands there instead
	 * @returns {void}
	 */
	replaceNodes(written) {
		getTreeEdits().replaceNodes(this, written);
	}

	/**
	 * Makes a node what another one is, keeping its number and place.
	 * @experimental `javascript.syntax` tree; unstable API
	 * @param {number} node the node
	 * @param {number} other the one whose record it takes, which nothing holds
	 * @returns {void}
	 */
	adopt(node, other) {
		getTreeEdits().adopt(this, node, other);
	}

	/**
	 * Copies a node and what it holds.
	 * @experimental `javascript.syntax` tree; unstable API
	 * @param {number} node a node
	 * @param {(node: number, copy: number) => void} copied told each node copied, what it holds first
	 * @returns {number} a copy of it, with what it holds
	 */
	copy(node, copied) {
		return getTreeEdits().copy(this, node, copied);
	}

	/**
	 * Walks what a node holds, children first, putting what `leave` gives for
	 * each node of the types asked for in its place.
	 * @experimental `javascript.syntax` tree; unstable API
	 * @param {number} root the node, which stays
	 * @param {Uint8Array} types by `NodeType`, 1 for one `leave` is asked about
	 * @param {number[]} parents filled with the nodes holding the one left, the outermost first, no parentheses
	 * @param {(node: number) => number} leave gives what stands there, the node itself where it stays
	 * @returns {void}
	 */
	rewrite(root, types, parents, leave) {
		getTreeEdits().rewrite(this, root, types, parents, leave);
	}

	/**
	 * Sets the slot a node's record holds a part in.
	 * @param {i32} part the `Part`
	 * @param {i32} node the node
	 * @param {string} text the part's text
	 * @returns {void}
	 */
	setPart(part, node, text) {
		const slot = this._partSlots[this._types[node] * PART_STRIDE + part];
		this._slots[this._bases[node] + slot] = this.addValue(text);
	}

	/**
	 * Writes a parsed node and everything under it, children before their
	 * parent in source order, as the parser writes; a child already written
	 * stands as its id.
	 * @param {EstreeInput} root the node the parser made
	 * @param {string=} input the source its offsets point into, read for a literal's missing `raw`
	 * @param {boolean=} skipUnknown write a node of a type the tree has no layout for as none, as the walk skips it, instead of throwing
	 * @returns {number} its id
	 */
	addEstree(root, input = "", skipUnknown = false) {
		return getEstreeWriter(false, this._typescript)(
			this,
			/** @type {EstreeSource} */ (root),
			input,
			skipUnknown
		);
	}

	/**
	 * `addEstree` for objects from outside the parser, skipping node types the
	 * tree lacks: each node's object is kept and served for it, as on its own.
	 * @param {EstreeInput} root the node another parser or a plugin made
	 * @param {string} input the source its offsets point into
	 * @returns {number} its id
	 */
	_addOriginalEstree(root, input) {
		if (this._originals === undefined) this._originals = [];
		this._recordOriginals = true;
		try {
			return this.addEstree(root, input, true);
		} finally {
			this._recordOriginals = false;
		}
	}

	/**
	 * `addEstree` in two passes with no recursion, which the compiled writer
	 * hands a subtree nested deeper than it recurses.
	 * @param {EstreeSource} root the node the parser made
	 * @param {string} input the source its offsets point into, read for a literal's missing `raw`
	 * @param {boolean} skipUnknown whether a child of a type the tree lacks is written as no node
	 * @returns {number} its id
	 */
	_addEstreeInOrder(root, input, skipUnknown) {
		const types = getTreeNodeTypes(this._typescript);
		// Each node's children are pushed in source order and popped last first,
		// so read backwards `visited` holds every child before its parent.
		/** @type {EstreeSource[]} */
		const visited = [];
		// WHY: a child's id is known only once written, after `visited` is read
		// backwards. Each object child takes a slot in `refs`, in field order,
		// that its pop fills with its index in `visited`; `refStarts` holds where
		// each node's slots start. A field holding an object shared with another
		// (an import's `imported` and `local`) is visited once per field.
		/** @type {number[]} */
		const refStarts = [];
		/** @type {number[]} */
		const refs = [];
		/** @type {EstreeSource[]} */
		const work = [root];
		/** @type {number[]} */
		const workRefs = [-1];
		let slotCount = 0;
		let listCount = 0;
		let itemCount = 0;
		while (work.length > 0) {
			const object = /** @type {EstreeSource} */ (work.pop());
			const ref = /** @type {number} */ (workRefs.pop());
			const type = /** @type {Record<string, number>} */ (NodeType)[
				object.type
			];
			const descriptor = types[type];
			if (descriptor === undefined) {
				// its slot keeps `-1`, which writes as no node
				if (skipUnknown && ref >= 0) continue;
				throw new Error(`Unknown node type ${object.type}`);
			}
			if (ref >= 0) refs[ref] = visited.length;
			visited.push(object);
			refStarts.push(refs.length);
			slotCount += this._slotCounts[type];
			const { fields } = descriptor;
			for (let f = 0; f < fields.length; f++) {
				const field = fields[f];
				if (field.kind === FIELD_NODE) {
					const value = object[field.name];
					if (value && typeof value === "object") {
						work.push(/** @type {EstreeSource} */ (value));
						workRefs.push(refs.length);
						refs.push(-1);
					}
				} else if (field.kind === FIELD_LIST) {
					listCount++;
					const value = /** @type {EstreeSourceItem[] | undefined} */ (
						object[field.name]
					);
					if (value === undefined) continue;
					itemCount += value.length;
					for (let i = 0; i < value.length; i++) {
						const item = value[i];
						if (item !== null && typeof item === "object") {
							work.push(item);
							workRefs.push(refs.length);
							refs.push(-1);
						}
					}
				}
			}
		}
		this.reserve(visited.length, slotCount, listCount, itemCount);
		const idAt = new Int32Array(visited.length);
		let node = 0;
		for (let v = visited.length - 1; v >= 0; v--) {
			const object = visited[v];
			let cursor = refStarts[v];
			const type = /** @type {Record<string, number>} */ (NodeType)[
				object.type
			];
			let start = object.start;
			let end = object.end;
			if (typeof start !== "number" || typeof end !== "number") {
				const range = object.range;
				if (typeof start !== "number") {
					start = range !== undefined ? range[0] : 0;
				}
				if (typeof end !== "number") end = range !== undefined ? range[1] : 0;
			}
			node = this.add(type, start, end);
			idAt[v] = node;
			if (this._recordOriginals) {
				/** @type {EstreeInput[]} */ (this._originals)[node] = object;
			}
			const attributes = object.attributes;
			if (
				attributes !== undefined &&
				/** @type {{ [LEGACY_ASSERT_ATTRIBUTES]?: boolean }} */ (attributes)[
					LEGACY_ASSERT_ATTRIBUTES
				]
			) {
				this.markLegacyAssert(node);
			}
			const base = this._bases[node];
			// ESTree leaves a literal's `raw` optional; the tree reads it back
			const missingRaw = type === NodeType.Literal && object.raw === undefined;
			const { fields } = /** @type {TreeNodeType} */ (types[type]);
			for (let f = 0; f < fields.length; f++) {
				const field = fields[f];
				switch (field.kind) {
					case FIELD_NODE: {
						const value = object[field.name];
						this._slots[base + field.slot] =
							typeof value === "number"
								? value
								: value && typeof value === "object"
									? idOfRef(idAt, refs[cursor++])
									: 0;
						break;
					}
					case FIELD_LIST: {
						// An edition before attributes leaves them off an import or export.
						const items = /** @type {EstreeSourceItem[] | undefined} */ (
							object[field.name]
						);
						const length = items === undefined ? 0 : items.length;
						const list = this._openList(length);
						this._slots[base + field.slot] = list;
						const listItems = this._listItems;
						const listStart = this._listStarts[list];
						for (let i = 0; i < length; i++) {
							const item = /** @type {EstreeSourceItem[]} */ (items)[i];
							listItems[listStart + i] =
								typeof item === "number"
									? item
									: item !== null && typeof item === "object"
										? idOfRef(idAt, refs[cursor++])
										: 0;
						}
						break;
					}
					case FIELD_FLAG:
						if (object[field.name]) this._flags[node] |= field.slot;
						break;
					case FIELD_OPTIONAL: {
						const value = object[field.name];
						if (value !== undefined) {
							this._slots[base + field.slot] = this.addValue(
								/** @type {TreeValue} */ (value)
							);
						}
						break;
					}
					case FIELD_VALUE:
						this._slots[base + field.slot] = this.addValue(
							/** @type {TreeValue} */ (
								missingRaw && field.name === "raw"
									? literalRaw(object, input, start, end)
									: object[field.name]
							)
						);
						break;
					default: {
						const value =
							missingRaw && field.name === "raw"
								? literalRaw(object, input, start, end)
								: object[field.name];
						if (value !== null) {
							this._slots[base + field.slot] = this.addValue(
								/** @type {TreeValue | undefined} */ (value)
							);
						}
					}
				}
			}
		}
		return node;
	}

	/**
	 * Writes a node a plugin built while this tree is read into it, keeping
	 * the lazy objects already made reading the columns the write may grow.
	 * @param {EstreeInput} object the node
	 * @param {string} input the source its offsets point into
	 * @returns {number} its id
	 */
	appendEstree(object, input) {
		const node = this._addOriginalEstree(object, input);
		this._syncLazySource();
		return node;
	}

	/**
	 * Writes a node from its record, as `addNode` does, while this tree is
	 * read, keeping the lazy objects already made reading the grown columns.
	 * @param {number} type the node's `NodeType`
	 * @param {number} start where it starts
	 * @param {number} end where it ends
	 * @param {number} flags its `Flag` bits
	 * @param {(number | null)=} slot0 its record's first slot
	 * @param {(number | null)=} slot1 the second
	 * @param {(number | null)=} slot2 the third
	 * @param {(number | null)=} slot3 the fourth
	 * @returns {number} its id
	 */
	appendNode(type, start, end, flags, slot0, slot1, slot2, slot3) {
		const node = this.addNode(
			type,
			start,
			end,
			flags,
			slot0,
			slot1,
			slot2,
			slot3
		);
		this._syncLazySource();
		return node;
	}

	/**
	 * Points the pinned lazy source at the columns a write may have grown.
	 * @returns {void}
	 */
	_syncLazySource() {
		const source = this._lazySource;
		if (source !== undefined) {
			source.originals = this._originals;
			source.types = this._types;
			source.starts = this._starts;
			source.ends = this._ends;
			source.flags = this._flags;
			source.bases = this._bases;
			source.slots = this._slots;
			source.listStarts = this._listStarts;
			source.listLengths = this._listLengths;
			source.listItems = this._listItems;
			source.values = this._values;
			source.count = this._nodeCount + 1;
		}
	}

	/**
	 * @param {(number | null)[]} nodes the list's items, null for a hole
	 * @returns {number} the list, from 1
	 */
	_addList(nodes) {
		const list = this._reserveList(nodes.length);
		const start = this._listStarts[list];
		for (let i = 0; i < nodes.length; i++) {
			const item = nodes[i];
			this._listItems[start + i] = item === null ? 0 : item;
		}
		return list;
	}

	/**
	 * @param {i32} length how many items the list holds, each `0` until set
	 * @returns {number} the list, from 1
	 */
	_reserveList(length) {
		const list = this._openList(length);
		const start = this._listStarts[list];
		this._listItems.fill(0, start, start + length);
		return list;
	}

	/**
	 * Takes the next list and room for its items, which the caller writes: a
	 * reset tree's columns still hold the last tree's.
	 * @param {i32} length how many items the list holds
	 * @returns {number} the list, from 1
	 */
	_openList(length) {
		this._newestListSlot = -1;
		const list = ++this._listCount;
		if (list >= this._listStarts.length) {
			this._listStarts = growColumn(this._listStarts, list + 1, listGrowHint);
			this._listLengths = growColumn(this._listLengths, list + 1, listGrowHint);
		}
		const start = this._listItemTop;
		const top = start + length;
		this._listItemTop = top;
		if (top > this._listItems.length) {
			this._listItems = growColumn(this._listItems, top, listItemGrowHint);
		}
		this._listStarts[list] = start;
		this._listLengths[list] = length;
		return list;
	}

	/**
	 * Grows the columns once to hold this many more nodes, slots, lists and
	 * list items, where writing a tree of a known size would double them,
	 * copying each column every time.
	 * @param {number} nodes how many more nodes
	 * @param {number} slots how many more record slots
	 * @param {number} lists how many more lists
	 * @param {number} items how many more list items
	 * @returns {void}
	 */
	reserve(nodes, slots, lists, items) {
		const nodeTop = this._nodeCount + nodes + 1;
		if (nodeTop > this._types.length) this._growNodeColumns(nodeTop);
		const slotTop = this._slotTop + slots;
		if (slotTop > this._slots.length) {
			this._slots = growColumn(this._slots, slotTop, slotGrowHint);
		}
		const listTop = this._listCount + lists + 1;
		if (listTop > this._listStarts.length) {
			this._listStarts = growColumn(this._listStarts, listTop, listGrowHint);
			this._listLengths = growColumn(this._listLengths, listTop, listGrowHint);
		}
		const itemTop = this._listItemTop + items;
		if (itemTop > this._listItems.length) {
			this._listItems = growColumn(this._listItems, itemTop, listItemGrowHint);
		}
	}

	/**
	 * The ESTree object of a node of this tree, the same object each time:
	 * the lazy one once `lazyEstree` was asked for, else as `toEstreeObject`
	 * builds it without options.
	 * @param {i32} node the node, or `0` for none
	 * @returns {EstreeNode | null} the node's object, or null for none
	 */
	estree(node) {
		const originals = this._originals;
		if (originals !== undefined) {
			const original = originals[node];
			if (original !== undefined) {
				return /** @type {EstreeNode} */ (original);
			}
		}
		if (this._lazySource !== undefined) {
			return lazyObjectOf(this._lazySource, node);
		}
		if (this._releasedSource !== undefined) {
			return lazyObjectOf(this._releasedSource, node);
		}
		return this.estreeObject(node);
	}

	/**
	 * The ESTree object of a node of this tree as `toEstreeObject` builds it,
	 * the same object for the same options. A long node reads each child from
	 * the tree when its field is first read: a release copies what they read.
	 * @param {i32} node the node, or `0` for none
	 * @param {EstreeObjectOptions=} options what the objects hold beside ESTree's fields
	 * @param {string=} input the source the tree was read from, for `locations`
	 * @returns {EstreeNode | null} the node's object, or null for none
	 */
	estreeObject(node, options, input) {
		const ranges = options !== undefined && options.ranges === true;
		const locations = options !== undefined && options.locations === true;
		const edition =
			options === undefined || options.ecmaVersion === undefined
				? this._edition
				: editionOf(options.ecmaVersion);
		const sourceFile =
			options !== undefined && locations && options.sourceFile !== undefined
				? options.sourceFile
				: null;
		const variant =
			(ranges ? ESTREE_RANGES : 0) | (locations ? ESTREE_LOCATIONS : 0);
		let sources = this._estreeSources;
		if (sources === undefined) sources = this._estreeSources = [];
		/** @type {LazySource | undefined} */
		let source;
		for (const candidate of sources) {
			if (
				candidate.variant === variant &&
				candidate.edition === edition &&
				candidate.sourceFile === sourceFile
			) {
				source = candidate;
				break;
			}
		}
		if (source === undefined) {
			source = createLazySource(this);
			source.variant = variant;
			source.edition = edition;
			source.sourceFile = sourceFile;
			if (locations) source.input = input;
			source.factory = getEstreeFactory(
				variant,
				edition,
				sourceFile !== null,
				this._typescript
			);
			sources.push(source);
		}
		return /** @type {EstreeFactory} */ (source.factory)(source, node);
	}

	/**
	 * A node's ESTree object, as `estree` makes it: a path's way to an object
	 * for code that still reads one.
	 * @param {i32} node the node, or `0` for none
	 * @returns {EstreeNode | null} the node's object, or null for none
	 */
	object(node) {
		return this.estree(node);
	}

	/**
	 * The lazy ESTree object of a node: it builds a child's object the first
	 * time its field is read, so a node nothing reads gets none. From then on
	 * `estree` serves these objects for every node of this tree.
	 * @param {i32} node the node, or `0` for none
	 * @returns {EstreeNode | null} the node's object, or null for none
	 */
	lazyEstree(node) {
		return lazyObjectOf(this._prepareLazySource(), node);
	}

	// TODO in the next major release: remove the legacy `assert` keyword, `markLegacyAssert`,
	// `legacyAssert` and `_legacyAsserts`
	/**
	 * Records that the legacy `assert` keyword opens a declaration's attributes.
	 * @param {i32} node an import or export declaration
	 * @returns {void}
	 */
	markLegacyAssert(node) {
		if (this._legacyAsserts === undefined) {
			this._legacyAsserts = new Set();
			shareLegacyAsserts(this);
		}
		this._legacyAsserts.add(node);
	}

	/**
	 * @param {i32} node an import or export declaration
	 * @returns {boolean} whether the legacy `assert` keyword opens its attributes
	 */
	legacyAssert(node) {
		return this._legacyAsserts !== undefined && this._legacyAsserts.has(node);
	}

	/**
	 * Where the text reads `<!--` as `<`, `!` and `--`, as only a module does;
	 * a script, the source's text set in one, would read a comment from there.
	 * @returns {readonly number[]} the offset of each `<`, in source order
	 */
	htmlOpensAsOperators() {
		return this._htmlOpensAsOperators === undefined
			? EMPTY_POSITIONS
			: this._htmlOpensAsOperators;
	}

	/**
	 * The node a lazy object of this tree stands for, the way back from `lazyEstree`.
	 * @param {EstreeNode} object an ESTree object
	 * @returns {number} its node, or `0` for an object this tree did not make lazily
	 */
	nodeOf(object) {
		const originals = this._originals;
		if (originals !== undefined) {
			let ids = this._originalIds;
			if (ids === undefined) ids = this._originalIds = new WeakMap();
			// maps the nodes written since the last lookup, appended ones included
			for (
				let node = this._originalIdsTop + 1;
				node <= this._nodeCount;
				node++
			) {
				const original = originals[node];
				if (original !== undefined) ids.set(original, node);
			}
			this._originalIdsTop = this._nodeCount;
			const id = ids.get(object);
			if (id !== undefined) return id;
		}
		const source = this._lazySource;
		if (source === undefined) return 0;
		return getLazyReaders(this._typescript).nodeOf(object, source);
	}

	/**
	 * @returns {LazySource} the columns this tree's lazy objects read
	 */
	_prepareLazySource() {
		if (this._lazySource === undefined) {
			this._releasedSource = undefined;
			this._lazySource = createLazySource(this);
		}
		return this._lazySource;
	}

	/**
	 * The columns a reader of this tree's nodes keeps reading after the tree is
	 * released and reused: a release copies them for it, as for a lazy object.
	 * @returns {LazySource} the source `lazyObjectOfSource` reads a node of
	 */
	pinSource() {
		const source = this._prepareLazySource();
		source.pinned = true;
		return source;
	}

	/**
	 * Lets a release skip copying the columns for readers of nodes the text
	 * parses back to: such a reader parses the text again if it reads later.
	 * @param {() => SyntaxTree} rebuild parses the same text into a new tree
	 * @returns {void}
	 */
	setRebuild(rebuild) {
		this._rebuild = rebuild;
		this._rebuildCount = this._nodeCount;
	}

	/**
	 * The source an evaluation of a node reads: unpinned when a rebuild can
	 * make the node again, so a release copies nothing for it.
	 * @param {i32} node the node
	 * @returns {LazySource} the source `lazyObjectOfSource` reads the node of
	 */
	evaluationSource(node) {
		const source = this._prepareLazySource();
		if (this._rebuild !== undefined && node <= this._rebuildCount) {
			source.rebuild = this._rebuild;
		} else {
			source.pinned = true;
		}
		return source;
	}

	/**
	 * Lets the lazy objects made so far keep reading their nodes once this tree
	 * forgets them: they get a copy of the part of the columns the tree used.
	 * @param {boolean} keep whether `estree` serves the objects after this
	 * @returns {CompiledAs<void, undefined>} nothing; compiled code skips it
	 */
	_detachLazySource(keep) {
		const source = this._lazySource;
		if (source === undefined) return;
		this._lazySource = undefined;
		if (detachLazySource(this, source) && keep) this._releasedSource = source;
	}

	/**
	 * Lets the objects `toEstreeObject` made keep reading their nodes once this
	 * tree forgets them, as `_detachLazySource` does for the lazy ones.
	 * @returns {CompiledAs<void, undefined>} nothing; compiled code skips it
	 */
	_detachEstreeSources() {
		const sources = this._estreeSources;
		if (sources === undefined) return;
		this._estreeSources = undefined;
		for (const source of sources) detachLazySource(this, source);
	}

	/**
	 * @param {i32} node the node
	 * @returns {number} its `NodeType`
	 */
	type(node) {
		return this._types[node];
	}

	/**
	 * @param {i32} node the node
	 * @returns {number} where it starts in the input
	 */
	start(node) {
		return this._starts[node];
	}

	/**
	 * @param {i32} node the node
	 * @returns {number} where it ends in the input
	 */
	end(node) {
		return this._ends[node];
	}

	/**
	 * @param {i32} node the node
	 * @returns {[number, number]} where it starts and ends in the input
	 */
	range(node) {
		return [this._starts[node], this._ends[node]];
	}

	/**
	 * @param {i32} node the node
	 * @returns {string} an identifier's name, `""` for any other node
	 */
	name(node) {
		const slot = this._nameSlots[this._types[node]];
		if (slot === -1) return "";
		const value = this._slots[this._bases[node] + slot];
		return value === 0 ? "" : /** @type {string} */ (this._values[value - 1]);
	}

	/**
	 * @param {i32} node the node
	 * @returns {TreeValue | undefined} a literal's or template element's value, `""` for any other node
	 */
	value(node) {
		const slot = this._valueSlots[this._types[node]];
		if (slot === -1) return "";
		const value = this._slots[this._bases[node] + slot];
		return value === 0 ? "" : this._values[value - 1];
	}

	/**
	 * @param {i32} field the `Field`
	 * @param {i32} node the node
	 * @returns {number} how many nodes the field holds, at most one for a single node
	 */
	fieldCount(field, node) {
		const encoded = this._fieldSlots[this._types[node] * FIELD_STRIDE + field];
		if (encoded === -1) return 0;
		const slot = this._slots[this._bases[node] + (encoded >> 1)];
		if ((encoded & 1) === 0) return slot === 0 ? 0 : 1;
		return this._listLengths[slot];
	}

	/**
	 * Walks a node and what it holds, each before its children in field order.
	 * @param {number} node the node walked from
	 * @param {(node: number) => boolean | undefined} test true where found, false to skip a node's children
	 * @returns {boolean} whether `test` found a node
	 */
	findNode(node, test) {
		const found = test(node);
		if (found !== undefined) return found;
		// Children go on a shared stack, last first, so each pops in walk order;
		// a `test` that walks again stacks above `findStackTop`.
		const stack = findStack;
		const bottom = findStackTop;
		let top = bottom;
		const types = this._types;
		const bases = this._bases;
		const slots = this._slots;
		const childFrom = this._childFrom;
		const childSlots = this._childSlots;
		const listStarts = this._listStarts;
		const listLengths = this._listLengths;
		const listItems = this._listItems;
		// A `test` that throws leaves the stack where this walk found it.
		try {
			let current = node;
			for (;;) {
				const type = types[current];
				const from = childFrom[type];
				const base = bases[current];
				for (let f = childFrom[type + 1] - 1; f >= from; f--) {
					const encoded = childSlots[f];
					const value = slots[base + (encoded >> 1)];
					if ((encoded & 1) === 0) {
						if (value !== 0) stack[top++] = value;
						continue;
					}
					const start = listStarts[value];
					for (let i = start + listLengths[value] - 1; i >= start; i--) {
						const item = listItems[i];
						if (item !== 0) stack[top++] = item;
					}
				}
				for (;;) {
					if (top === bottom) return false;
					current = stack[--top];
					findStackTop = top;
					const childFound = test(current);
					if (childFound === undefined) break;
					if (childFound) return true;
				}
			}
		} finally {
			findStackTop = bottom;
		}
	}

	/**
	 * @param {i32} i the item's index
	 * @param {i32} field the `Field`
	 * @param {i32} node the node
	 * @returns {number} the field's `i`-th node, `0` past the end or for a hole
	 */
	field(i, field, node) {
		const encoded = this._fieldSlots[this._types[node] * FIELD_STRIDE + field];
		if (encoded === -1) return 0;
		const slot = this._slots[this._bases[node] + (encoded >> 1)];
		if ((encoded & 1) === 0) return i === 0 ? slot : 0;
		return i < this._listLengths[slot]
			? this._listItems[this._listStarts[slot] + i]
			: 0;
	}

	/**
	 * @param {i32} flag the `Flag`
	 * @param {i32} node the node
	 * @returns {boolean} whether the flag is set
	 */
	flag(flag, node) {
		return (this._flags[node] & flag) !== 0;
	}

	/**
	 * Pushes a node's children in its fields' order, holes left out, for a
	 * walk that reaches every node without naming each type's fields.
	 * @param {i32} node the node
	 * @param {number[]} out the list the children are pushed onto
	 * @returns {void}
	 */
	pushChildren(node, out) {
		this.writeChildren(node, out, out.length);
	}

	/**
	 * Writes a node's children as `pushChildren` pushes them, from `at` on, so
	 * a walk can reuse one list as its stack without resizing it.
	 * @param {i32} node the node
	 * @param {number[]} out the list the children are written into
	 * @param {number} at where in it the first child goes, at most its length
	 * @returns {number} where the last child written ends
	 */
	writeChildren(node, out, at) {
		const type = this._types[node];
		const childSlots = this._childSlots;
		const to = this._childFrom[type + 1];
		const base = this._bases[node];
		const slots = this._slots;
		for (let f = this._childFrom[type]; f < to; f++) {
			const encoded = childSlots[f];
			const value = slots[base + (encoded >> 1)];
			if ((encoded & 1) === 0) {
				if (value !== 0) out[at++] = value;
				continue;
			}
			const listItems = this._listItems;
			const start = this._listStarts[value];
			const end = start + this._listLengths[value];
			for (let i = start; i < end; i++) {
				const item = listItems[i];
				if (item !== 0) out[at++] = item;
			}
		}
		return at;
	}

	/**
	 * @param {i32} part the `Part`
	 * @param {i32} node the node
	 * @returns {string | null} the part's text, null where the node has none
	 */
	textOf(part, node) {
		const slot = this._partSlots[this._types[node] * PART_STRIDE + part];
		if (slot === -1) return null;
		const value = this._slots[this._bases[node] + slot];
		return value === 0 ? null : /** @type {string} */ (this._values[value - 1]);
	}
}

// What `A` reads while no tree is walked, so its reads keep one receiver map.
const EMPTY_TREE = new SyntaxTree();

/**
 * Adds a regular expression's `regex` and a bigint's `bigint` to a literal's
 * object, which ESTree spells out beside its value and the tree reads off it.
 * @param {EstreeTarget} literal the literal's object, its value and raw set
 * @returns {void}
 */
const literalFormsOf = (literal) => {
	const raw = /** @type {string | null} */ (literal.raw);
	if (raw !== null && raw.charCodeAt(0) === 47) {
		const end = raw.lastIndexOf("/");
		literal.regex = { pattern: raw.slice(1, end), flags: raw.slice(end + 1) };
	}
	if (typeof literal.value === "bigint") literal.bigint = String(literal.value);
};

/**
 * @param {MutablyBorrowed<SyntaxTree>} tree the tree
 * @returns {LazySource} the columns of the tree, for its lazy objects to read
 */
const createLazySource = (tree) => ({
	types: tree._types,
	starts: tree._starts,
	ends: tree._ends,
	flags: tree._flags,
	bases: tree._bases,
	slots: tree._slots,
	listStarts: tree._listStarts,
	listLengths: tree._listLengths,
	listItems: tree._listItems,
	values: tree._values,
	legacyAsserts: tree._legacyAsserts,
	objects: [],
	firstNode: 0,
	first: undefined,
	originals: tree._originals,
	count: tree._nodeCount + 1,
	pinned: false,
	released: false,
	rebuild: undefined,
	rebuilt: undefined,
	variant: 0,
	typescript: tree._typescript,
	edition: tree._edition,
	sourceFile: null,
	lineStarts: undefined,
	input: undefined,
	positionOffsets: undefined,
	positions: undefined,
	factory: undefined,
	lists: undefined,
	edited: false
});

/** @typedef {{ objectOf: LazyObjectOf, nodeOf: LazyNodeOf }} LazyReaders */

/** @type {LazyReaders | undefined} */
let lazyReaders;
/** @type {LazyReaders | undefined} */
let typeScriptLazyReaders;

/**
 * Compiles, on first use, a class per node type whose object holds its flags
 * and values and builds each child's object only when the field is first read.
 * @param {boolean} typescript whether the objects are a full TypeScript tree's
 * @returns {LazyReaders} the function making a node's object once, and the way back
 */
const getLazyReaders = (typescript) => {
	const known = typescript ? typeScriptLazyReaders : lazyReaders;
	if (known !== undefined) return known;
	const types = getTreeNodeTypes(typescript);
	/** @type {string[]} */
	const code = [];
	/** @type {string[]} */
	const classes = [];
	/** @type {Set<string>} */
	const cacheNames = new Set();
	for (let type = 0; type < types.length; type++) {
		const descriptor = types[type];
		if (descriptor === undefined) continue;
		const { name } = descriptor;
		/** @type {string[]} */
		const assigns = [];
		/** @type {string[]} */
		const getters = [];
		for (const field of descriptor.fields) {
			const slot = `s.slots[s.bases[node] + ${field.slot}]`;
			// symbol-keyed, so for-in, Object.keys and JSON see only ESTree's fields
			const cache = `[$cache_${field.name}]`;
			cacheNames.add(field.name);
			switch (field.kind) {
				case FIELD_FLAG:
					assigns.push(
						`this.${field.name} = (s.flags[node] & ${field.slot}) !== 0;`
					);
					break;
				case FIELD_NODE:
				case FIELD_LIST: {
					assigns.push(`this${cache} = undefined;`);
					const own = `s.slots[s.bases[this[$node]] + ${field.slot}]`;
					const read =
						field.kind === FIELD_NODE
							? `objectOf(s, ${own})`
							: field.name === "attributes"
								? `attributesOf(s, this[$node], ${own})`
								: `listOf(s, ${own})`;
					getters.push(
						`${JSON.stringify(
							field.name
						)}: { enumerable: true, configurable: true, get() { let v = this${cache}; if (v === undefined) { const s = this[$source]; v = ${read}; this${cache} = v; } return v; }, set(v) { this${cache} = v; } }`
					);
					break;
				}
				case FIELD_OPTIONAL:
					assigns.push(
						`if ((t = ${slot}) !== 0) this.${field.name} = s.values[t - 1];`
					);
					break;
				default:
					assigns.push(
						`this.${field.name} = (t = ${slot}) === 0 ? null : s.values[t - 1];`
					);
			}
		}
		if (name === "Literal") assigns.push("literalForms(this);");
		code.push(
			`function Lazy${name}(s, node) { let t = 0; this.type = ${JSON.stringify(
				name
			)}; this.start = s.starts[node]; this.end = s.ends[node]; this[$source] = s; this[$node] = node; ${assigns.join(
				" "
			)} }`,
			`Lazy${name}.prototype = Object.create(EstreeObject.prototype, { ${getters.join(
				", "
			)} });`
		);
		classes.push(`case ${type}: o = new Lazy${name}(s, node); break;`);
	}
	const compiled = /** @type {LazyReaders} */ (
		// eslint-disable-next-line no-new-func
		new Function(
			"EstreeObject",
			"literalForms",
			"legacyAssert",
			`"use strict";
const $source = Symbol("lazySource");
const $node = Symbol("lazyNode");
${[...cacheNames]
	.map((field) => `const $cache_${field} = Symbol(${JSON.stringify(field)});`)
	.join("\n")}
function objectOf(s, node) {
	if (node === 0) return null;
	let o = s.objects[node];
	if (o !== undefined) return o;
	const originals = s.originals;
	if (originals !== undefined && (o = originals[node]) !== undefined) return o;
	switch (s.types[node]) {
		${classes.join("\n\t\t")}
		default: return null;
	}
	let objects = s.objects;
	if (objects.length === 0) {
		// sized and filled at once: stores at scattered ids into a growing
		// array are several times slower than into a dense one
		objects = s.objects = [];
		objects.length = s.count;
		objects.fill(undefined);
	}
	objects[node] = o;
	return o;
}
function listOf(s, slot) {
	const start = s.listStarts[slot];
	const length = s.listLengths[slot];
	const out = new Array(length);
	for (let i = 0; i < length; i++) out[i] = objectOf(s, s.listItems[start + i]);
	return out;
}
function attributesOf(s, node, slot) {
	const out = listOf(s, slot);
	if (s.legacyAsserts !== undefined && s.legacyAsserts.has(node)) out[legacyAssert] = true;
	return out;
}
${code.join("\n")}
return { objectOf, nodeOf(o, s) { return o[$source] === s ? o[$node] : 0; } };`
		)(EstreeObject, literalFormsOf, LEGACY_ASSERT_ATTRIBUTES)
	);
	if (typescript) typeScriptLazyReaders = compiled;
	else lazyReaders = compiled;
	return compiled;
};

/**
 * A node's lazy object, made the first time it is asked for.
 * @param {LazySource} source the columns it reads
 * @param {i32} node the node, or `0` for none
 * @returns {EstreeNode | null} its object, or null for none
 */
const lazyObjectOf = (source, node) =>
	// `0` stands for no node: a tree prepared for objects compiles their classes
	// only once one is read
	node === 0 ? null : getLazyReaders(source.typescript).objectOf(source, node);

// Which of `EstreeObjectOptions` a family of objects is compiled for.
const ESTREE_RANGES = 1;
const ESTREE_LOCATIONS = 2;

/** @type {Map<string, EstreeFactory>} */
const estreeFactories = new Map();

/**
 * Offset of each line's first character, CRLF counted once as acorn's
 * `lineBreak` does. `toEstreeObject` reads its objects' `loc` lazily and
 * in any order, which a sorted table answers in a binary search each, where
 * `LocConverter`'s cursor would walk back line by line.
 * @param {string} source source code
 * @returns {number[]} line start offsets
 */
const buildLineStarts = (source) => {
	const lineStarts = [0];
	if (!source.includes("\u2028") && !source.includes("\u2029")) {
		let cr = source.indexOf("\r");
		while (cr !== -1 && source.charCodeAt(cr + 1) === 10) {
			cr = source.indexOf("\r", cr + 2);
		}
		if (cr === -1) {
			// `indexOf` searches natively, ~3x a char-code loop; a CRLF starts the
			// next line after its `\n` either way
			let i = source.indexOf("\n");
			while (i !== -1) {
				lineStarts.push(i + 1);
				i = source.indexOf("\n", i + 1);
			}
			return lineStarts;
		}
	}
	const len = source.length;
	for (let i = 0; i < len; i++) {
		const ch = source.charCodeAt(i);
		if (ch === 13 && source.charCodeAt(i + 1) === 10) i++;
		if (ch === 10 || ch === 13 || ch === 0x2028 || ch === 0x2029) {
			lineStarts.push(i + 1);
		}
	}
	return lineStarts;
};

/**
 * @param {number[]} lineStarts each line's first offset
 * @param {i32} offset an offset
 * @returns {number} the zero-based line it falls on
 */
const lineIndexOf = (lineStarts, offset) => {
	let lo = 0;
	let hi = lineStarts.length - 1;
	while (lo < hi) {
		const mid = (lo + hi + 1) >>> 1;
		if (lineStarts[mid] <= offset) lo = mid;
		else hi = mid - 1;
	}
	return lo;
};

// WHY: a node spanning at most this many characters gets its whole subtree
// built at once as plain data properties; a longer one reads each child on
// first access through an own accessor, which costs several plain stores.
const ESTREE_EAGER_SPAN = 2048;
// how deep a subtree built at once nests before its deeper nodes read lazily
const ESTREE_EAGER_DEPTH = 1000;
// how many of the last positions made a `loc` can share, a power of two:
// nearly every shared one is a parent's start or end its child just made
const ESTREE_POSITION_SLOTS = 256;

/**
 * A source of one empty node for `getEstreeFactory`'s objects to read, so
 * each of their shapes can be made once without a tree.
 * @param {number} edition the edition whose fields the objects hold
 * @param {boolean} typescript whether the objects are a full TypeScript tree's
 * @returns {LazySource} the source
 */
const shapeSourceOf = (edition, typescript) => {
	let slots = 0;
	for (const descriptor of getTreeNodeTypes(typescript)) {
		if (descriptor !== undefined && descriptor.slotCount > slots) {
			slots = descriptor.slotCount;
		}
	}
	const source = createLazySource(EMPTY_TREE);
	source.types = new Uint8Array(1);
	source.starts = new Int32Array(1);
	source.ends = new Int32Array(1);
	source.flags = new Uint16Array(1);
	source.bases = new Int32Array(1);
	source.slots = new Int32Array(slots);
	source.listStarts = new Int32Array(1);
	source.listLengths = new Int32Array(1);
	source.listItems = new Int32Array(1);
	source.values = [];
	source.objects = [undefined];
	source.count = 1;
	source.edition = edition;
	source.input = "";
	return source;
};

/**
 * Compiles, on first use, the objects `toEstreeObject` builds for one set of
 * options: per node type, one function building a short node's subtree at
 * once and one constructor whose own accessors read a long node's children.
 * @param {number} variant `ESTREE_RANGES` and `ESTREE_LOCATIONS` bits
 * @param {number} edition the edition whose fields the objects hold
 * @param {boolean} sourced whether each `loc` holds a `source`
 * @param {boolean} typescript whether the objects are a full TypeScript tree's
 * @returns {EstreeFactory} the function making a node's object once
 */
const getEstreeFactory = (variant, edition, sourced, typescript) => {
	const key = `${variant} ${edition} ${sourced} ${typescript}`;
	const cached = estreeFactories.get(key);
	if (cached !== undefined) return cached;
	// WHY: V8 tracks where an object literal is made and, once most of a
	// site's objects survive, makes them in the old generation, where a `new`
	// object is copied by each scavenge. With `range` the prototype is
	// Object's, so the eager objects are literals; a `loc` always is one.
	const literal = (variant & ESTREE_RANGES) !== 0;
	const types = getTreeNodeTypes(typescript);
	/** @type {string[]} */
	const code = [];
	const loc = (variant & ESTREE_LOCATIONS) !== 0;
	const locValue = `{ start: positionOf(s, start), end: positionOf(s, end)${
		sourced ? ", source: s.sourceFile" : ""
	} }`;
	for (let type = 0; type < types.length; type++) {
		const descriptor = types[type];
		if (descriptor === undefined) continue;
		const { name } = descriptor;
		/** @type {TreeField[]} */
		const fields = [];
		/** @type {TreeField[]} */
		const late = [];
		for (const field of descriptor.fields) {
			if (field.lastBefore !== 0) {
				(edition >= field.lastBefore ? fields : late).push(field);
			} else if (edition >= field.edition) {
				fields.push(field);
			}
		}
		fields.push(...late);
		/** @type {string[]} */
		const lazyAssigns = [];
		/** @type {string[]} */
		const accessors = [];
		/** @type {string[]} */
		const children = [];
		/** @type {EstreeEntry[]} */
		const entries = [];
		for (const field of fields) {
			const slot = `s.slots[s.bases[node] + ${field.slot}]`;
			const eagerSlot = `slots[base + ${field.slot}]`;
			switch (field.kind) {
				case FIELD_FLAG: {
					const value = `(s.flags[node] & ${field.slot}) !== 0`;
					lazyAssigns.push(`this.${field.name} = ${value};`);
					entries.push({ name: field.name, value, slot: eagerSlot });
					break;
				}
				case FIELD_NODE:
				case FIELD_LIST: {
					const own = `s.slots[s.bases[this[$node]] + ${field.slot}]`;
					const read =
						field.kind === FIELD_NODE
							? `objectOf(s, ${own})`
							: `listOf(s, ${own}, ${
									field.name === "attributes" ? "this[$node]" : "0"
								})`;
					const accessor = `${name}_${field.name}`;
					accessors.push(
						`const ${accessor} = { enumerable: true, configurable: true, get() { const s = this[$source]; return ${read}; }, set(v) { this[$source].edited = true; setField(this, ${JSON.stringify(
							field.name
						)}, v); } }; accessors.add(${accessor}.get);`
					);
					lazyAssigns.push(
						`defineProperty(this, ${JSON.stringify(field.name)}, ${accessor});`
					);
					const child = `c${children.length}`;
					children.push(
						field.kind === FIELD_NODE
							? `const ${child} = eagerOf(s, ${eagerSlot}, depth);`
							: `const ${child} = eagerListOf(s, ${eagerSlot}, ${
									field.name === "attributes" ? "node" : "0"
								}, depth);`
					);
					entries.push({ name: field.name, value: child, slot: eagerSlot });
					break;
				}
				case FIELD_OPTIONAL:
					lazyAssigns.push(
						`if ((t = ${slot}) !== 0) this.${field.name} = s.values[t - 1];`
					);
					entries.push({ name: field.name, value: undefined, slot: eagerSlot });
					break;
				default:
					lazyAssigns.push(
						`this.${field.name} = (t = ${slot}) === 0 ? null : s.values[t - 1];`
					);
					entries.push({
						name: field.name,
						value: `(t = ${eagerSlot}) === 0 ? null : s.values[t - 1]`,
						slot: eagerSlot
					});
			}
		}
		const forms = name === "Literal";
		/**
		 * @param {boolean} lazy whether the object makes its `loc` when first read
		 * @returns {string} the statements storing what every object holds first
		 */
		const head = (lazy) =>
			`let t = 0; const start = s.starts[node], end = s.ends[node]; this.type = ${JSON.stringify(
				name
			)}; this.start = start; this.end = end;${
				loc
					? lazy
						? ' defineProperty(this, "loc", lazyLoc);'
						: ` this.loc = ${locValue};`
					: ""
			}${variant & ESTREE_RANGES ? " this.range = [start, end];" : ""}`;
		/**
		 * @param {string} target the object the statements store into
		 * @param {EstreeEntry[]} list the fields they store, in order
		 * @returns {string} the statements
		 */
		const stores = (target, list) =>
			list
				.map(({ name: field, value, slot }) =>
					value === undefined
						? `if ((t = ${slot}) !== 0) ${target}.${field} = s.values[t - 1];`
						: `${target}.${field} = ${value};`
				)
				.join(" ");
		if (literal) {
			// a field stored only when set, and every one after it, is stored
			// once the literal is made, which keeps acorn's key order
			let inline = entries.findIndex((entry) => entry.value === undefined);
			if (inline === -1) inline = entries.length;
			code.push(
				`builders[${type}] = function (s, node, depth) { const slots = s.slots, base = s.bases[node]; ${children.join(
					" "
				)} let t = 0; const start = s.starts[node], end = s.ends[node]; const o = { type: ${JSON.stringify(
					name
				)}, start: start, end: end,${
					loc ? ` loc: ${locValue},` : ""
				} range: [start, end]${entries
					.slice(0, inline)
					.map((entry) => `, ${entry.name}: ${entry.value}`)
					.join("")} }; ${stores("o", entries.slice(inline))}${
					forms ? " literalForms(o);" : ""
				} return o; };`
			);
		} else {
			const params = children.map((_, i) => `, c${i}`).join("");
			code.push(
				`function ${name}(s, node, slots, base${params}) { ${head(
					false
				)} ${stores("this", entries)}${forms ? " literalForms(this);" : ""} }`,
				`${name}.prototype = proto;`,
				`builders[${type}] = function (s, node, depth) { const slots = s.slots, base = s.bases[node]; ${children.join(
					" "
				)} return new ${name}(s, node, slots, base${params}); };`
			);
		}
		if (accessors.length === 0) continue;
		// only an object with a child field reads its node back
		code.push(
			...accessors,
			`function Lazy${name}(s, node) { ${head(
				true
			)} hidden.value = s; defineProperty(this, $source, hidden); hidden.value = node; defineProperty(this, $node, hidden); hidden.value = undefined; ${lazyAssigns.join(
				" "
			)} }`,
			`Lazy${name}.prototype = proto;`,
			`lazyBuilders[${type}] = function (s, node) { return new Lazy${name}(s, node); };`
		);
	}
	const factory = /** @type {EstreeFactory} */ (
		// eslint-disable-next-line no-new-func
		new Function(
			"proto",
			"literalForms",
			"legacyAssert",
			"lineIndexOf",
			"buildLineStarts",
			"shapeSource",
			"$source",
			"$node",
			"accessors",
			`"use strict";
const defineProperty = Object.defineProperty;
// one descriptor reused for each hidden slot: no object made per definition
const hidden = { value: undefined, writable: true, enumerable: false, configurable: true };
// by node type, the function building a node's object and its whole subtree
const builders = [];
const lazyBuilders = [];
// an object of each shape: while one lives, V8 keeps its map and the code
// compiled against it, which a collection would otherwise discard
let kept;
function keepShapes() {
	const s = shapeSource(${edition}, ${typescript});
	kept = [];
	${loc ? "lineStartsOf(s);" : ""}
	for (const build of builders) if (build !== undefined) kept.push(build(s, 0, 0));
	for (const build of lazyBuilders) if (build !== undefined) kept.push(build(s, 0));
}
function setField(o, name, v) {
	defineProperty(o, name, { value: v, writable: true, enumerable: true, configurable: true });
}
// the line table is built when the first \`loc\` is: an object that is
// only made, never read, scans no text
function lineStartsOf(s) {
	s.lineStarts = buildLineStarts(s.input);
	s.input = undefined;
	s.positionOffsets = new Int32Array(${ESTREE_POSITION_SLOTS}).fill(-1);
	s.positions = new Array(${ESTREE_POSITION_SLOTS}).fill(undefined);
}
// the same offset's position is one object, as acorn shares a token's: the
// last few made are found by the offset's low bits
function positionOf(s, offset) {
	const slot = offset & ${ESTREE_POSITION_SLOTS - 1};
	const offsets = s.positionOffsets;
	if (offsets[slot] === offset) return s.positions[slot];
	const lineStarts = s.lineStarts;
	const line = lineIndexOf(lineStarts, offset);
	const position = { line: line + 1, column: offset - lineStarts[line] };
	offsets[slot] = offset;
	s.positions[slot] = position;
	return position;
}
${
	loc
		? `// a long node's \`loc\`, made when first read
const lazyLoc = { enumerable: true, configurable: true, get() { const s = this[$source], node = this[$node]; if (s.lineStarts === undefined) lineStartsOf(s); const start = s.starts[node], end = s.ends[node]; const v = ${locValue}; setField(this, "loc", v); return v; }, set(v) { setField(this, "loc", v); } };`
		: ""
}
// sized and filled at once: stores at scattered ids into a growing array
// are several times slower than into a dense one
function allocateObjects(s) {
	const objects = s.objects = [];
	objects.length = s.count;
	objects.fill(undefined);
	if (s.firstNode !== 0) objects[s.firstNode] = s.first;
	return objects;
}
function objectOf(s, node) {
	if (node === 0) return null;
	let objects = s.objects;
	const lazy = lazyBuilders[s.types[node]];
	if (lazy === undefined || s.ends[node] - s.starts[node] <= ${ESTREE_EAGER_SPAN}) {
		if (objects.length === 0) allocateObjects(s);${
			loc ? "\n\t\tif (s.lineStarts === undefined) lineStartsOf(s);" : ""
		}
		return eagerOf(s, node, 0);
	}
	let o;
	if (objects.length === 0) {
		// the first long node's object is held apart, so a read that stops
		// there never pays for a slot per node
		if (s.firstNode === node) return s.first;
		if (s.firstNode !== 0) {
			objects = allocateObjects(s);
		} else {
			const originals = s.originals;
			if (originals !== undefined && (o = originals[node]) !== undefined) return o;
			o = lazy(s, node);
			s.firstNode = node;
			s.first = o;
			return o;
		}
	}
	o = objects[node];
	if (o !== undefined) return o;
	const originals = s.originals;
	if (originals !== undefined && (o = originals[node]) !== undefined) return o;
	o = lazy(s, node);
	objects[node] = o;
	return o;
}
// with \`objects\` allocated, as \`objectOf\` leaves it; \`depth\` counts the eager
// objects being built around it: an argument costs less than a shared variable
function eagerOf(s, node, depth) {
	if (node === 0) return null;
	const objects = s.objects;
	let o = objects[node];
	if (o !== undefined) return o;
	const originals = s.originals;
	if (originals !== undefined && (o = originals[node]) !== undefined) return o;
	const type = s.types[node];
	const build = builders[type];
	if (build === undefined) return null;
	if (depth < ${ESTREE_EAGER_DEPTH} || lazyBuilders[type] === undefined) {
		o = build(s, node, depth + 1);
	} else {
		// a node this deep reads its children when first read, as a long one does
		o = lazyBuilders[type](s, node);
	}
	objects[node] = o;
	return o;
}
function eagerListOf(s, slot, owner, depth) {
	const start = s.listStarts[slot];
	const length = s.listLengths[slot];
	const out = new Array(length);
	for (let i = 0; i < length; i++) out[i] = eagerOf(s, s.listItems[start + i], depth);
	if (owner !== 0 && s.legacyAsserts !== undefined && s.legacyAsserts.has(owner)) out[legacyAssert] = true;
	return out;
}
function listOf(s, slot, owner) {
	let lists = s.lists;
	if (slot !== 0 && lists !== undefined) {
		const cached = lists[slot];
		if (cached !== undefined) return cached;
	}
	const start = s.listStarts[slot];
	const length = s.listLengths[slot];
	const out = new Array(length);
	for (let i = 0; i < length; i++) out[i] = objectOf(s, s.listItems[start + i]);
	if (owner !== 0 && s.legacyAsserts !== undefined && s.legacyAsserts.has(owner)) out[legacyAssert] = true;
	if (slot !== 0) {
		if (lists === undefined) lists = s.lists = [];
		lists[slot] = out;
	}
	return out;
}
${code.join("\n")}
return function (s, node) {
	if (kept === undefined) keepShapes();
	return objectOf(s, node);
};`
		)(
			variant & ESTREE_RANGES ? Object.prototype : EstreeObject.prototype,
			literalFormsOf,
			LEGACY_ASSERT_ATTRIBUTES,
			lineIndexOf,
			buildLineStarts,
			shapeSourceOf,
			ESTREE_SOURCE,
			ESTREE_NODE,
			estreeAccessors
		)
	);
	estreeFactories.set(key, factory);
	return factory;
};

/**
 * The edition an `ecmaVersion` option names, as acorn numbers it.
 * @param {EcmaVersion} ecmaVersion the option
 * @returns {number} the edition, `LATEST_EDITION` for the latest
 */
const editionOf = (ecmaVersion) =>
	ecmaVersion === "latest"
		? LATEST_EDITION
		: ecmaVersion >= 2015
			? ecmaVersion - 2009
			: ecmaVersion;

// WHY: one object holds the walk's state, as CSS's and HTML's trees do theirs:
// V8 reads its fields at fixed offsets, which a minify reads faster than the
// module's own variables (2% fewer instructions on lodash).
/**
 * The walk a JavaScript `SourceProcessor` run drives: the tree its parse wrote,
 * the node a visitor is at, and the nodes enclosing it, innermost last.
 */
class WalkState {
	constructor() {
		/** @type {SyntaxTree | null} */
		this._walkTree = null;
		// Whether a parse wrote `_walkTree` and so releases it; one a caller keeps is not.
		this._walkOwned = false;
		this._input = "";
		this._walkNode = 0;
		this._walkIndex = 0;
		/** @type {number[]} */
		this._walkParents = [];
		this._walkSkipped = false;
		this._walkStopped = false;
		/** @type {JavascriptVisitors} */
		this._walkVisitors = [];
		/** @type {VisitorFn<JavascriptPath>[][] | null} */
		this._walkHalted = null;
		/** @type {LocConverter | null} */
		this._locConverter = null;
		// Where the run prints: each node's printer fires once its children are done.
		/** @type {JavascriptPrintContext | undefined} */
		this._writer = undefined;
		// The path the visitors are handed: the run's processor's own, which reads
		// through `A` and holds the run's `state`.
		/** @type {JavascriptPath} */
		this._walkPath = A;
		// By `NodeType`, 1 for the nodes the printer prints inside their parent's text.
		/** @type {Uint8Array | undefined} */
		this._walkInlined = undefined;
		// The scopes a print reads its names by, which a renamed node leaves.
		/** @type {import("./syntax-printer").TreeNames | null | undefined} */
		this._walkNames = undefined;
		// What the names edits take out or change named, and the nodes they move or
		// rename, before a print that decides on the edited tree, else null.
		/** @type {{ definitions: Set<import("./syntax-printer").TreeDefinition>, placed: number[], counts: boolean } | null} */
		this._walkReached = null;
		// Whether a `SourceProcessor` walk is running, its tree then the one `A` reads.
		this._walking = false;
		// Whether the walk's loop leaves off: a visitor stopped a walk that prints
		// nothing, or edited the tree, which hands the walk over to `resumeEdited`.
		this._walkBreaks = false;
		// Whether a visitor edited the tree, so `_editContext` walks the rest of it.
		this._walkEdited = false;
		/** @type {EditContext | undefined} the edits every language makes alike, made by the first */
		this._editContext = undefined;
		/** @type {Map<number, number> | null} where each node an edit moved now stands, which orders it among its new siblings */
		this._walkPlacedAt = null;
		// Whether the visitors firing are `exit` ones, which find their node's children walked.
		this._walkExiting = false;
		/** @type {JavascriptSourceType | undefined} what the walked source is read as */
		this._walkSourceType = undefined;
		// Whether the walk's parse allowed a top-level `return`, as `bare_returns` does.
		this._walkAllowReturnOutsideFunction = false;
		// Whether the walk reads a kept tree, and whether it only walks it.
		this._keptRun = false;
		this._keptWalkOnly = false;
		// Whether a print of a kept tree edited it, which consumes the tree.
		this._keptEdited = false;
		this._walkProgram = 0;
	}
}

// Each node type's child fields, the order they are written in: the fields
// holding a node or a list of them, built on first use.
/** @type {number[][] | undefined} */
let childFields;
/** @type {number[][] | undefined} */
let typeScriptChildFields;

/**
 * @param {boolean=} typescript whether to read a full TypeScript tree's nodes
 * @returns {number[][]} by `NodeType`, the `Field`s holding its children
 */
const getChildFields = () => {
	if (childFields !== undefined) return childFields;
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
	if (typescript) typeScriptChildFields = byType;
	else childFields = byType;
	return byType;
};

/**
 * A node's children in source order: its fields' items, a template's
 * quasis and expressions taking turns as they are written.
 * @param {Borrowed<SyntaxTree>} tree the tree
 * @param {i32} node the node
 * @returns {number[]} its children, a hole left out
 */
const childrenOf = (tree, node) => {
	const childFields = getChildFields();
	const fields = childFields[tree.type(node)];
	/** @type {Mutable<number[]>} */
	const children = [];
	for (let f = 0; f < fields.length; f++) {
		const count = tree.fieldCount(fields[f], node);
		for (let i = 0; i < count; i++) {
			const child = tree.field(i, fields[f], node);
			if (child === 0) continue;
			// Inserted where it starts; a shorthand property's key and value start
			// alike and keep their fields' order.
			let at = children.length;
			while (at > 0 && tree.start(children[at - 1]) > tree.start(child)) at--;
			children.splice(at, 0, child);
		}
	}
	return children;
};

/**
 * @param {Borrowed<SyntaxTree>} tree the tree
 * @param {i32} node a node
 * @returns {number} where it stands among its siblings: where an edit moved it, else where it starts
 */
const placedStart = (tree, node) => {
	if (S._walkPlacedAt !== null) {
		const placed = S._walkPlacedAt.get(node);
		if (placed !== undefined) return placed;
	}
	return tree.start(node);
};

/**
 * A node's children in source order, as `childrenOf` reads them, once a
 * visitor edited the tree: a field's own items keep the order the edits
 * gave them, which may set them apart from where they start.
 * @param {Borrowed<SyntaxTree>} tree the tree
 * @param {i32} node the node
 * @returns {number[]} its children, a hole left out
 */
const editedChildrenOf = (tree, node) => {
	const childFields = getChildFields();
	const fields = childFields[tree.type(node)];
	/** @type {Mutable<number[]>} */
	const children = [];
	for (let f = 0; f < fields.length; f++) {
		const count = tree.fieldCount(fields[f], node);
		// A field's own items keep their order, which a visitor's edit may have
		// set apart from where they start.
		let own = 0;
		for (let i = 0; i < count; i++) {
			const child = tree.field(i, fields[f], node);
			if (child === 0) continue;
			// Inserted where it starts; a shorthand property's key and value start
			// alike and keep their fields' order.
			let at = children.length;
			while (
				at > own &&
				placedStart(tree, children[at - 1]) > placedStart(tree, child)
			) {
				at--;
			}
			children.splice(at, 0, child);
			own = at + 1;
		}
	}
	return children;
};

/**
 * Fires the visitors of a list, the walk at `node`.
 * @param {VisitorFn<JavascriptPath>[]} visitors the list
 * @param {i32} node the node they fire for
 * @param {i32} index its index among its siblings
 * @returns {void}
 */
const fireVisitors = (visitors, node, index) => {
	try {
		for (let i = 0; i < visitors.length; i++) {
			S._walkNode = node;
			S._walkIndex = index;
			visitors[i](S._walkPath);
		}
	} catch (error) {
		throw require("../util/locateVisitorError")(error, S._walkPath, NodeType);
	}
};

/**
 * Prints a node and everything under it where no visitor fires: its fields'
 * nodes in turn, rather than sorted into source order, its printer last.
 * @param {Borrowed<SyntaxTree>} tree the tree
 * @param {i32} node the node
 * @returns {void}
 */
const printNodeTree = (tree, node) => {
	const type = tree._types[node];
	const from = tree._childFrom[type];
	const to = tree._childFrom[type + 1];
	if (from !== to) {
		const base = tree._bases[node];
		S._walkParents.push(node);
		for (let f = from; f < to; f++) {
			const encoded = tree._childSlots[f];
			const slot = tree._slots[base + (encoded >> 1)];
			if ((encoded & 1) === 0) {
				if (slot !== 0) printChildTree(tree, slot);
				continue;
			}
			const start = tree._listStarts[slot];
			const end = start + tree._listLengths[slot];
			for (let i = start; i < end; i++) {
				const child = tree._listItems[i];
				if (child !== 0) printChildTree(tree, child);
			}
		}
		S._walkParents.pop();
	}
	S._walkNode = node;
	S._walkIndex = 0;
	/** @type {JavascriptPrintContext} */ (S._writer).printNode(
		node,
		S._walkPath
	);
};

/**
 * Prints a child of the node `printNodeTree` prints: first what its printer
 * reads before it, then the child and everything under it, unless its parent's
 * printer prints it inside its own text or it was printed early.
 * @param {Borrowed<SyntaxTree>} tree the tree
 * @param {number} child the child
 * @returns {void}
 */
const printChildTree = (tree, child) => {
	if (
		S._walkInlined === undefined ||
		S._walkInlined[tree._types[child]] === 0
	) {
		printNodeTree(tree, child);
	}
};

/**
 * Prints a node ahead of its place, below the innermost node of the walk's
 * path holding it: its parent, as a node read before it is in its list. What
 * its own printer reads prints first, and one whose text is unread prints once.
 * @param {Borrowed<SyntaxTree>} tree the tree
 * @param {i32} node the node
 * @returns {void}
 */
const printEarly = (tree, node) => {
	if (
		S._walkPrintedEarly !== undefined &&
		S._walkPrintedEarly.has(node) &&
		// Read once, its text is gone, which a holder printing again reads anew.
		/** @type {JavascriptPrintContext} */ (S._writer).lookup(node) !== ""
	) {
		return;
	}
	const first = S._walkEarly === undefined ? undefined : S._walkEarly.get(node);
	if (first !== undefined) printEarly(tree, first);
	let depth = S._walkParents.length;
	while (
		depth > 0 &&
		(tree.start(S._walkParents[depth - 1]) > tree.start(node) ||
			tree.end(S._walkParents[depth - 1]) < tree.end(node))
	) {
		depth--;
	}
	const below = S._walkParents.splice(depth);
	printNodeTree(tree, node);
	for (let i = 0; i < below.length; i++) S._walkParents.push(below[i]);
	if (S._walkPrintedEarly === undefined) S._walkPrintedEarly = new Set();
	S._walkPrintedEarly.add(node);
};

/**
 * Prints a node once the walk is done with it, where the run prints.
 * @param {i32} node the node
 * @param {i32} index its index among its siblings
 * @returns {void}
 */
const printWalked = (node, index) => {
	if (S._writer === undefined) return;
	S._walkNode = node;
	S._walkIndex = index;
	S._writer.printNode(node, A);
};

/**
 * A visiting walk entering a node: first prints what its printer reads before
 * it, as `printChildTree` does, and counts a node printed ahead of its place.
 * @param {Borrowed<SyntaxTree>} tree the tree
 * @param {number} node the node
 * @returns {boolean} whether it was printed ahead of its place
 */
const entersEarly = (tree, node) => {
	if (S._walkEarly === undefined) return false;
	const early = S._walkEarly.get(node);
	if (early !== undefined) printEarly(tree, early);
	if (S._walkPrintedEarly === undefined || !S._walkPrintedEarly.has(node)) {
		return false;
	}
	S._walkInEarly++;
	return true;
};

/**
 * @param {number} node a node the walk is done with
 * @returns {boolean} whether it was printed ahead of its place, which it leaves
 */
const leavesEarly = (node) => {
	if (S._walkPrintedEarly === undefined || !S._walkPrintedEarly.has(node)) {
		return false;
	}
	S._walkInEarly--;
	return true;
};

/**
 * Stands in for a hook `syntax-parser.js` installs as it loads.
 * @returns {never} nothing; it always throws
 */
const parserNotLoaded = () => {
	throw new Error("javascript syntax: the parser has not loaded");
};

/** @type {EditedWalk} */
const editedWalk = {
	get tree() {
		return /** @type {SyntaxTree} */ (S._walkTree);
	},
	get program() {
		return S._walkProgram;
	},
	get sourceType() {
		if (S._walkSourceType !== undefined) return S._walkSourceType;
		const tree = /** @type {SyntaxTree} */ (S._walkTree);
		return tree.textOf(Part.sourceType, S._walkProgram) === "script"
			? "script"
			: "module";
	},
	get ctx() {
		return /** @type {EditContext} */ (S._editContext);
	},
	types: getTreeNodeTypes,
	childrenOf: editedChildrenOf,
	isIdentifierStart,
	isIdentifierChar,
	parse: parserNotLoaded
};

/**
 * The walk's steps, which `EditContext` takes over once a visitor edits.
 * @type {import("./syntax-editor").WalkSteps}
 */
const walkSteps = {
	root: () => S._walkProgram,
	size: () => /** @type {SyntaxTree} */ (S._walkTree).size,
	isNode: (node) =>
		node >= 1 && node <= /** @type {SyntaxTree} */ (S._walkTree).size,
	childrenOf: (node) =>
		editedChildrenOf(/** @type {SyntaxTree} */ (S._walkTree), node),
	moved: (nodes, offset) => {
		if (S._walkPlacedAt === null) S._walkPlacedAt = new Map();
		for (const node of nodes) S._walkPlacedAt.set(node, offset);
	},
	place: (node, index, exiting) => {
		S._walkNode = node;
		S._walkIndex = index;
		S._walkExiting = exiting;
	},
	current: () => S._walkNode,
	exiting: () => S._walkExiting,
	printing: () => S._writer !== undefined,
	halted: () => S._walkStopped && S._writer === undefined,
	began: () => {
		S._walkEdited = true;
		S._walkBreaks = true;
	},
	enter: (node, index, visits) => {
		const tree = /** @type {SyntaxTree} */ (S._walkTree);
		const bucket = visits ? S._walkVisitors[tree.type(node)] : undefined;
		S._walkSkipped = false;
		if (bucket !== undefined) fireVisitors(bucket.enter, node, index);
		return !S._walkSkipped;
	},
	exit: (node, index, visits) => {
		const bucket = visits
			? S._walkVisitors[/** @type {SyntaxTree} */ (S._walkTree).type(node)]
			: undefined;
		if (bucket !== undefined && !S._walkStopped) {
			S._walkExiting = true;
			fireVisitors(bucket.exit, node, index);
			S._walkExiting = false;
		}
	},
	print: printWalked,
	suspend: () => {
		const node = S._walkNode;
		const index = S._walkIndex;
		const skipped = S._walkSkipped;
		const exiting = S._walkExiting;
		S._walkExiting = false;
		return () => {
			S._walkNode = node;
			S._walkIndex = index;
			S._walkSkipped = skipped;
			S._walkExiting = exiting;
		};
	}
};

/**
 * @param {i32} node a node
 * @returns {number[]} its children in source order, as edits left them
 */
const readChildren = (node) =>
	S._walkEdited
		? editedChildrenOf(/** @type {SyntaxTree} */ (S._walkTree), node)
		: childrenOf(/** @type {SyntaxTree} */ (S._walkTree), node);

/**
 * Marks the kept tree a print reads as edited, so the print consumes it.
 * @returns {void}
 */
const noteKeptEdit = () => {
	if (S._keptRun) S._keptEdited = true;
};

/**
 * @returns {EditContext} the walk's edits, made on first use
 */
const getEditContext = () => {
	if (S._editContext === undefined) {
		const { EditContext } = require("../util/SourceProcessor");

		S._editContext = new EditContext(
			getEditor().editableTreeOf(editedWalk, walkSteps),
			S._walkParents
		);
	}
	return S._editContext;
};

/**
 * Notes the nodes an edit moves, whose names `settleNames` settles before the
 * print decides.
 * @param {string | number | (string | number)[]} input text or nodes the edit places
 * @returns {void}
 */
const noteMoved = (input) => {
	const reached = S._walkReached;
	if (reached === null || !S._walkNames) return;
	const nodes = Array.isArray(input) ? [...input] : [input];
	while (nodes.length !== 0) {
		const node = nodes.pop();
		if (typeof node !== "number" || node === 0) continue;
		reached.placed.push(node);
		for (const child of readChildren(node)) nodes.push(child);
	}
};

/**
 * Notes what the names in a node an edit takes out or changes named.
 * @param {number} node the node
 * @param {boolean=} renames whether it is a name taking another, which counts whatever prints
 * @returns {void}
 */
const noteReached = (node, renames) => {
	const reached = S._walkReached;
	if (reached === null || !S._walkNames) return;
	if (!renames && !reached.counts) return;
	const { definitions } = S._walkNames;
	const nodes = [node];
	while (nodes.length !== 0) {
		const at = /** @type {number} */ (nodes.pop());
		const definition = definitions[at];
		if (definition) reached.definitions.add(definition);
		for (const child of readChildren(at)) nodes.push(child);
	}
};

/**
 * Ends the visitors of a print that decides on the whole tree after them.
 * @param {number} size how many nodes the tree had before them
 * @returns {void}
 */
const endEdits = (size) => {
	if (S._walkEdited && S._walkNames && S._walkReached !== null) {
		const { counts, definitions, placed } = S._walkReached;
		getEditor().settleNames(
			editedWalk,
			S._walkNames,
			size,
			definitions,
			placed,
			counts
		);
	}
	S._walkReached = null;
};

/**
 * The walk an edit is made in, where it is with each node read on the first.
 * @param {string} member the path member making the edit, for the error
 * @returns {EditedWalk} the walk
 */
const editWalk = (member) => {
	getTextEdits().refuseTreeEdit("javascript", member);
	if (!S._walking) {
		throw new Error(
			`javascript syntax: path.${member}() edits only a tree a SourceProcessor run walks`
		);
	}
	if (S._keptWalkOnly) {
		throw new Error(
			`javascript syntax: path.${member}() edits a kept tree only during a print, which then consumes it`
		);
	}
	getEditContext().start();
	return editedWalk;
};

// WHY: a class keeps the path's getters on the prototype, so `A` itself keeps
// fast properties; an object literal holding a getter falls into dictionary
// mode, which makes every read through it a lookup.
/**
 * The path every visitor of a JavaScript `SourceProcessor` run receives, its
 * reads defaulting to the node the walk is at; outside a walk it is `A`, read by
 * passing the node a parse returned.
 * @experimental exposed through `webpack.javascript.syntax.SourceProcessor`; unstable API
 */
class SyntaxPath {
	constructor() {
		/** @type {SyntaxTree} the tree the walk reads, an empty one while there is none */
		this._tree = EMPTY_TREE;
	}

	/**
	 * @returns {number} the current node, valid during a visitor callback
	 */
	get node() {
		return S._walkNode;
	}

	/**
	 * @returns {number | null} the enclosing node, null at the program
	 */
	get parent() {
		return S._walkParents.length === 0
			? null
			: S._walkParents[S._walkParents.length - 1];
	}

	/**
	 * @returns {number} the current node's index among its parent's children
	 */
	get index() {
		return S._walkIndex;
	}

	/** Stops the walk descending into the current node (enter only). */
	skipChildren() {
		S._walkSkipped = true;
	}

	/** Stops the walk: no visitor fires after the current one returns. */
	stop() {
		if (S._walkStopped) return;
		S._walkStopped = true;
		if (S._writer === undefined) S._walkBreaks = true;
		S._walkHalted = getHaltVisitors().haltVisitors(S._walkVisitors);
	}

	/**
	 * @param {number} level how many levels further out than the parent
	 * @returns {number} a node enclosing the current one, 0 past the program
	 */
	ancestor(level) {
		const at = S._walkParents.length - 1 - level;
		return at >= 0 ? S._walkParents[at] : 0;
	}

	/**
	 * @param {i32} type a `NodeType`
	 * @returns {boolean} whether a node enclosing the current one has that type
	 */
	within(type) {
		const tree = /** @type {SyntaxTree} */ (S._walkTree);
		for (let i = S._walkParents.length - 1; i >= 0; i--) {
			if (tree.type(S._walkParents[i]) === type) return true;
		}
		return false;
	}

	/**
	 * @param {number=} n node
	 * @returns {number} its `NodeType`
	 */
	type(n = S._walkNode) {
		return this._tree._types[n];
	}

	/**
	 * @param {number=} n node
	 * @returns {[number, number]} where it starts and ends in the input
	 */
	range(n = S._walkNode) {
		return this._tree.range(n);
	}

	/**
	 * @param {number=} n node
	 * @returns {number} where it starts in the input
	 */
	start(n = S._walkNode) {
		return this._tree._starts[n];
	}

	/**
	 * @param {number=} n node
	 * @returns {number} where it ends in the input
	 */
	end(n = S._walkNode) {
		return this._tree._ends[n];
	}

	/**
	 * Every JavaScript line terminator ends a line, as a parse error's position counts them.
	 * @param {number=} n node
	 * @returns {[number, number, number, number]} start line and column, end line and column (lines from 1, columns from 0)
	 */
	loc(n = S._walkNode) {
		const tree = /** @type {SyntaxTree} */ (S._walkTree);
		if (S._locConverter === null) {
			S._locConverter = new (getLocConverter())(S._input, "javascript");
		}
		const { line, column } = S._locConverter.get(tree.start(n));
		const end = S._locConverter.get(tree.end(n));
		return [line, column, end.line, end.column];
	}

	/**
	 * @param {number=} n node, or the start offset when `end` is given
	 * @param {number=} end end offset, to read the input between two offsets
	 * @returns {string} the node's source, or the input between the offsets
	 */
	source(n, end) {
		if (end !== undefined) return S._input.slice(n, end);
		const tree = /** @type {SyntaxTree} */ (S._walkTree);
		const node = n === undefined ? S._walkNode : n;
		return S._input.slice(tree.start(node), tree.end(node));
	}

	/**
	 * @param {number=} n node
	 * @returns {string} an identifier's name, "" for any other node
	 */
	name(n = S._walkNode) {
		const tree = this._tree;
		const slot = tree._nameSlots[tree._types[n]];
		if (slot === -1) return "";
		const value = tree._slots[tree._bases[n] + slot];
		return value === 0 ? "" : /** @type {string} */ (tree._values[value - 1]);
	}

	/**
	 * @param {number=} n node
	 * @returns {TreeValue | undefined} a literal's or template element's value, "" for any other node
	 */
	value(n = S._walkNode) {
		return this._tree.value(n);
	}

	/**
	 * An id is never reused within a parse, so the node is its own number.
	 * @param {number=} n node
	 * @returns {number} the node's place in parse order, the same in every parse of the same input with the same options
	 */
	ordinal(n = S._walkNode) {
		return n;
	}

	/**
	 * Puts text where the node is in a `mode: "copy"` run's output; the tree, and
	 * so what later visitors read, stays as parsed.
	 * @param {string} text the text
	 * @param {number=} n node
	 * @returns {void}
	 */
	replaceText(text, n = S._walkNode) {
		getTextEdits().record(
			"javascript",
			"replaceText",
			this.start(n),
			this.end(n),
			text
		);
	}

	/**
	 * Puts text just before or after the node in a `mode: "copy"` run's output.
	 * @param {"before" | "after"} where which side of the node
	 * @param {string} text the text
	 * @param {number=} n node
	 * @returns {void}
	 */
	insertText(where, text, n = S._walkNode) {
		const at = where === "before" ? this.start(n) : this.end(n);
		getTextEdits().record("javascript", "insertText", at, at, text);
	}

	/**
	 * @param {number=} n node
	 * @returns {number} how many children it has
	 */
	childCount(n = S._walkNode) {
		return readChildren(n).length;
	}

	/**
	 * @param {i32} i the child's index
	 * @param {number=} n node
	 * @returns {number} its `i`-th child in source order, `0` past the end
	 */
	child(i, n = S._walkNode) {
		const children = readChildren(n);
		return i < children.length ? children[i] : 0;
	}

	/**
	 * @param {number=} n node
	 * @returns {number[]} its children in source order, as a new array
	 */
	children(n = S._walkNode) {
		return readChildren(n);
	}

	/**
	 * @param {i32} field a `Field`
	 * @param {number=} n node
	 * @returns {number} how many nodes the field holds, at most one for a single node
	 */
	fieldCount(field, n = S._walkNode) {
		const tree = this._tree;
		const encoded = tree._fieldSlots[tree._types[n] * FIELD_STRIDE + field];
		if (encoded === -1) return 0;
		const slot = tree._slots[tree._bases[n] + (encoded >> 1)];
		if ((encoded & 1) === 0) return slot === 0 ? 0 : 1;
		return tree._listLengths[slot];
	}

	/**
	 * Walks a node and what it holds, each before its children in field order.
	 * @param {number} node the node walked from
	 * @param {(node: number) => boolean | undefined} test true where found, false to skip a node's children
	 * @returns {boolean} whether `test` found a node
	 */
	findNode(node, test) {
		return this._tree.findNode(node, test);
	}

	/**
	 * @param {i32} i the item's index
	 * @param {i32} field a `Field`
	 * @param {number=} n node
	 * @returns {number} the field's `i`-th node, `0` past the end or for a hole
	 */
	field(i, field, n = S._walkNode) {
		const tree = this._tree;
		const encoded = tree._fieldSlots[tree._types[n] * FIELD_STRIDE + field];
		if (encoded === -1) return 0;
		const slot = tree._slots[tree._bases[n] + (encoded >> 1)];
		if ((encoded & 1) === 0) return i === 0 ? slot : 0;
		return i < tree._listLengths[slot]
			? tree._listItems[tree._listStarts[slot] + i]
			: 0;
	}

	/**
	 * @param {i32} field a `Field` holding a list
	 * @param {string} name the name looked for
	 * @param {number=} n node
	 * @returns {number} the list's first item named `name`, `0` if none
	 */
	fieldNamed(field, name, n = S._walkNode) {
		const tree = /** @type {SyntaxTree} */ (S._walkTree);
		const count = tree.fieldCount(field, n);
		for (let i = 0; i < count; i++) {
			const item = tree.field(i, field, n);
			if (item !== 0 && tree.name(item) === name) return item;
		}
		return 0;
	}

	/**
	 * @param {i32} flag a `Flag`
	 * @param {number=} n node
	 * @returns {boolean} whether it is set
	 */
	flag(flag, n = S._walkNode) {
		return (this._tree._flags[n] & flag) !== 0;
	}

	/**
	 * A JavaScript node keeps no positions beyond its own.
	 * @param {i32} part a `Part`
	 * @param {number=} n node
	 * @returns {null} none
	 */
	rangeOf(part, n = S._walkNode) {
		return null;
	}

	/**
	 * @param {number} part a `Part`
	 * @param {number=} n node
	 * @returns {number} `-1`, as a JavaScript node keeps no positions beyond its own
	 */
	startOf(part, n = S._walkNode) {
		return -1;
	}

	/**
	 * @param {number} part a `Part`
	 * @param {number=} n node
	 * @returns {number} `-1`, as a JavaScript node keeps no positions beyond its own
	 */
	endOf(part, n = S._walkNode) {
		return -1;
	}

	/**
	 * @param {i32} part a `Part`
	 * @param {number=} n node
	 * @returns {string | null} the part's text, null where the node has none
	 */
	textOf(part, n = S._walkNode) {
		return this._tree.textOf(part, n);
	}

	/**
	 * Sets an identifier's name, which later reads return.
	 * @param {string} name the name, decoded
	 * @param {number=} n node
	 * @returns {void}
	 */
	setName(name, n = S._walkNode) {
		const walk = editWalk("setName");
		const editor = getEditor();
		const names = S._walkNames;
		let reservesName = false;
		if (names) {
			const container = walk.ctx.holderOf(n);
			const propertyName =
				walk.tree.type(n) === NodeType.Identifier &&
				container !== 0 &&
				editor.isPropertyName(walk, container, walk.ctx.locate(n).field);
			// A property name binds nothing, so a binding may be renamed to it.
			reservesName = !propertyName;
		}
		noteReached(n, true);
		editor.setName(walk, name, n);
		if (names) {
			// Renamed, it prints as written, as an edit's text does, not as read
			names.definitions[n] = null;
			if (S._walkReached !== null) S._walkReached.placed.push(n);
			// Mangling that has not run yet must not hand the same name out
			if (reservesName && names.reserved !== null) names.reserved.add(name);
		}
		noteKeptEdit();
	}

	/**
	 * Sets a literal's or template element's value, which later reads return;
	 * a literal's `raw` is written to match.
	 * @param {TreeValue} value the value, as `value()` reads it
	 * @param {number=} n node
	 * @returns {void}
	 */
	setValue(value, n = S._walkNode) {
		const walk = editWalk("setValue");
		getEditor().setValue(walk, value, n);
		noteKeptEdit();
	}

	/**
	 * Sets or clears a `Flag` the node's type has.
	 * @param {i32} flag a `Flag`
	 * @param {boolean} on whether it is set
	 * @param {number=} n node
	 * @returns {void}
	 */
	setFlag(flag, on, n = S._walkNode) {
		const walk = editWalk("setFlag");
		noteReached(n);
		getEditor().setFlag(walk, flag, on, n);
		noteKeptEdit();
	}

	/**
	 * Sets a `Part`'s text, as `textOf` reads it; `""` leaves an optional part out.
	 * @param {i32} part a `Part`
	 * @param {string} text its text
	 * @param {number=} n node
	 * @returns {void}
	 */
	setText(part, text, n = S._walkNode) {
		const walk = editWalk("setText");
		noteReached(n);
		getEditor().setText(walk, part, text, n);
		noteKeptEdit();
	}

	/**
	 * Puts nodes where the node is, text parsed as what the field holding it
	 * takes; the walk visits them, and the node leaves the tree.
	 * @param {string | number | (string | number)[]} replacement source text or a node, or several
	 * @param {number=} n node
	 * @returns {number[]} the nodes put in its place
	 */
	replaceWith(replacement, n = S._walkNode) {
		const walk = editWalk("replaceWith");
		noteReached(n);
		const result = walk.ctx.replaceWith(replacement, n);
		noteMoved(replacement);
		noteKeptEdit();
		return result;
	}

	/**
	 * Inserts nodes just before or after the node, or at the end of one of its
	 * fields; the walk visits them.
	 * @param {"before" | "after" | number} where `"before"` or `"after"` the node, or a `Field` of it
	 * @param {string | number | (string | number)[]} nodes source text or a node, or several
	 * @param {number=} n node
	 * @returns {number[]} the nodes inserted
	 */
	insert(where, nodes, n = S._walkNode) {
		const walk = editWalk("insert");
		const result = walk.ctx.insert(where, nodes, n);
		noteMoved(nodes);
		noteKeptEdit();
		return result;
	}

	/**
	 * Takes the node out of the tree; it reads as before until the next parse.
	 * @param {number=} n node
	 * @returns {void}
	 */
	remove(n = S._walkNode) {
		const walk = editWalk("remove");
		noteReached(n);
		walk.ctx.remove(n);
		noteKeptEdit();
	}
}

/** @type {Mutable<SyntaxPath>} */
const A = new SyntaxPath();
/** @type {Mutable<WalkState>} */
const S = new WalkState();
const WALK_FIELDS = /** @type {(keyof WalkState)[]} */ (Object.keys(S));

/**
 * Exchange one field of `S` with the same field of `parked`.
 * @template {keyof WalkState} K
 * @param {WalkState} parked the state to exchange with
 * @param {K} key the field
 * @returns {void}
 */
const swapField = (parked, key) => {
	const value = S[key];
	S[key] = parked[key];
	parked[key] = value;
};

/**
 * Makes `steps` a run whose walk is parked while a visitor is waited for.
 * @param {Generator<PromiseLike<void>, void, void>} steps the run
 * @returns {OpenedRun} the run
 */
const openWalk = (steps) => {
	const parked = new WalkState();
	let tree = EMPTY_TREE;
	/**
	 * Exchange the run's walk with the one in place.
	 * @returns {void}
	 */
	const swap = () => {
		for (const key of WALK_FIELDS) swapField(parked, key);
		const outer = A._tree;
		A._tree = tree;
		tree = outer;
	};
	return { steps, resume: swap, suspend: swap };
};

/**
 * The tree the last parse wrote, for a reader of many nodes, as the printer
 * is, that would rather not go through `A` for each; valid until the next parse.
 * @returns {SyntaxTree | null} the tree, null before any parse
 */
const parsedTree = () => S._walkTree;

/**
 * Takes the tree the last parse wrote from `A`, so a later parse leaves it
 * alone; the caller releases it once read.
 * @returns {SyntaxTree | null} the tree, null before any parse
 */
const takeParsedTree = () => {
	const tree = S._walkTree;
	S._walkTree = null;
	A._tree = EMPTY_TREE;
	S._walkOwned = false;
	S._input = "";
	S._locConverter = null;
	return tree;
};

/**
 * Hand back the tree the last `parseProgram` left for `A` to read.
 * @returns {void}
 */
const releaseParsedTree = () => {
	if (S._walkTree === null) return;
	if (S._walkOwned) S._walkTree.release();
	S._walkOwned = false;
	S._walkTree = null;
	A._tree = EMPTY_TREE;
	S._input = "";
	S._locConverter = null;
};

/**
 * Points `A` at a tree its caller keeps and releases, as the minifier keeps
 * one through a run; the next parse replaces it without releasing it.
 * @param {MutablyBorrowed<SyntaxTree>} tree the tree
 * @param {string} input the source it was parsed from
 * @returns {void}
 */
const readParsedTree = (tree, input) => {
	if (S._walking) {
		throw new Error(
			"javascript syntax: process() is running; a visitor cannot swap the tree it walks"
		);
	}
	releaseParsedTree();
	S._walkTree = tree;
	A._tree = tree;
	S._input = input;
	S._locConverter = null;
};
/** @type {import("../util/SourceProcessor").VisitedTree} */
const visitedTree = {
	nodeTypes: NodeType,
	encloses: (node) => S._walkParents.includes(node),
	edits: () => {
		const ctx = S._editContext;
		return ctx !== undefined && ctx.marks !== null ? ctx : undefined;
	}
};

module.exports.A = A;
module.exports.EMPTY_TREE = EMPTY_TREE;
module.exports.ESTREE_SOURCE = ESTREE_SOURCE;
module.exports.EstreeObject = EstreeObject;
module.exports.LEGACY_ASSERT_ATTRIBUTES = LEGACY_ASSERT_ATTRIBUTES;
module.exports.LazyLocNode = LazyLocNode;
module.exports.S = S;
module.exports.SyntaxPath = SyntaxPath;
module.exports.SyntaxTree = SyntaxTree;
module.exports.childrenOf = childrenOf;
module.exports.editedWalk = editedWalk;
module.exports.endEdits = endEdits;
module.exports.estreeUnreadNode = estreeUnreadNode;
module.exports.fireVisitors = fireVisitors;
module.exports.getChildFields = getChildFields;
module.exports.getEditContext = getEditContext;
module.exports.getHaltVisitors = getHaltVisitors;
module.exports.kRange = kRange;
module.exports.lazyObjectOf = lazyObjectOf;
module.exports.openWalk = openWalk;
module.exports.parsedTree = parsedTree;
module.exports.printNodeTree = printNodeTree;
module.exports.readParsedTree = readParsedTree;
module.exports.releaseParsedTree = releaseParsedTree;
module.exports.takeParsedTree = takeParsedTree;
module.exports.takeSpareTree = takeSpareTree;
module.exports.visitedTree = visitedTree;
