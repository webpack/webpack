/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What instrumenting a file tells the runtime, and the text it puts into the
 * file, both with ids of the file's own: so they can be kept on disk, and told
 * to a runtime with any other files in it, which gives each its real id.
 */

const runtime = require("./runtime");

/** @import { CoveragePlan } from "./coverage.js" */

/** @typedef {typeof import("./runtime")} Runtime */
/** @typedef {Extract<keyof Runtime, `define${string}` | "literal" | "noteWriteSite">} DefinitionName what of the runtime a file is described with */
/** @typedef {string | number | boolean | null | undefined} Plain */
/** @typedef {Plain | PlainObject | PlainList} PlainValue what the disk keeps as it is */
/** @typedef {{ [key: string]: PlainValue }} PlainObject */
/** @typedef {PlainValue[]} PlainList */

/**
 * @typedef {object} Definition
 * @property {DefinitionName} name the runtime's function to call
 * @property {PlainList} args what with
 * @property {boolean} hasIds whether any of that is an id the file was given before
 * @property {string | null} unlessCell a field that makes it needless when some file declares it `RefCell<T>`
 */

/**
 * A file as it is instrumented, for no runtime in particular.
 * @typedef {object} Instrumented
 * @property {string} code the source, maybe with types for its ownership tags
 * @property {number[]} positions where text goes into it, ascending
 * @property {string[]} texts what goes there
 * @property {boolean} isModule whether it is an ES module
 * @property {CoveragePlan | null} plan what was instrumented, `null` when it was left as written
 * @property {Definition[]} definitions what the runtime is told first
 */

// A file's own ids count from here: no other number of 16 digits starts so, and
// each is exact as a double.
const FIRST_ID = 9007100000000000;
const ID_REGEXP = /\b90071\d{11}\b/g;

/**
 * @param {PlainValue} value a part of what is defined
 * @returns {boolean} whether it has an id
 */
const namesId = (value) => {
	if (typeof value === "number") return value >= FIRST_ID;
	if (typeof value !== "object" || value === null) return false;
	return Object.values(value).some(namesId);
};

/**
 * Collects what a file is described with as it is instrumented.
 */
class Definitions {
	constructor() {
		/** @type {Definition[]} */
		this.list = [];
		// The ids of its `static mut` bindings.
		/** @type {Set<number>} */
		this.staticMuts = new Set();
	}

	/**
	 * @template {DefinitionName} K
	 * @param {K} name the runtime's function to call
	 * @param {Parameters<Runtime[K]>} args what with
	 * @returns {number} the id of what it defines, this file's own
	 */
	add(name, ...args) {
		const plain = /** @type {PlainList} */ (/** @type {unknown} */ (args));
		this.list.push({
			name,
			args: plain,
			hasIds: plain.some(namesId),
			unlessCell: null
		});
		return FIRST_ID + this.list.length - 1;
	}

	/**
	 * @param {Parameters<Runtime["defineBinding"]>[0]} descriptor which binding
	 * @returns {number} its id
	 */
	addBinding(descriptor) {
		const id = this.add("defineBinding", descriptor);
		if (descriptor.staticMut) this.staticMuts.add(id);
		return id;
	}

	/**
	 * @param {number} id a binding
	 * @returns {boolean} whether it is a module's own binding declared `Mutable<T>`, Rust's `static mut`
	 */
	isStaticMut(id) {
		return this.staticMuts.has(id);
	}

	/**
	 * @param {number} id a binding written through
	 * @param {string | null} field the field right after it: a write through a `RefCell<T>` one is the run's to judge
	 * @returns {void}
	 */
	addWriteSite(id, field) {
		this.add("noteWriteSite", id, false);
		this.list[this.list.length - 1].unlessCell = field;
	}
}

/**
 * @param {PlainValue} value a part of what is defined
 * @param {number[]} ids the runtime's id of each definition so far
 * @returns {PlainValue} it with those in place of the file's own
 */
const withIds = (value, ids) => {
	if (typeof value === "number") {
		return value >= FIRST_ID ? ids[value - FIRST_ID] : value;
	}
	if (typeof value !== "object" || value === null) return value;
	if (Array.isArray(value)) return value.map((item) => withIds(item, ids));
	return Object.fromEntries(
		Object.entries(value).map(([key, item]) => [key, withIds(item, ids)])
	);
};

/**
 * Tells the runtime of a file, and writes the file with the ids that gives.
 * @param {Instrumented} instrumented the file
 * @returns {{ code: string, plan: CoveragePlan | null }} the program to run in its place, and what was instrumented in it
 */
const link = ({ code, positions, texts, plan, definitions }) => {
	const functions =
		/** @type {Record<DefinitionName, (...args: PlainList) => number | undefined>} */ (
			/** @type {unknown} */ (runtime)
		);
	/** @type {number[]} */
	const ids = [];
	for (const { name, args, hasIds, unlessCell } of definitions) {
		const id =
			unlessCell !== null && runtime.isCell(unlessCell)
				? undefined
				: functions[name](
						...(hasIds ? args.map((item) => withIds(item, ids)) : args)
					);
		ids.push(id === undefined ? -1 : id);
	}
	/** @type {string[]} */
	const pieces = [];
	/** @type {number[]} */
	const shifts = [];
	let from = 0;
	let shift = 0;
	for (const [index, position] of positions.entries()) {
		const text = texts[index].replace(ID_REGEXP, (written) => {
			const id = ids[Number(written) - FIRST_ID];
			return id === undefined ? written : String(id);
		});
		pieces.push(code.slice(from, position), text);
		from = position;
		shift += text.length;
		shifts.push(shift);
	}
	pieces.push(code.slice(from));
	return {
		code: pieces.join(""),
		plan: plan === null ? null : { ...plan, positions, shifts }
	};
};

module.exports = { Definitions, link };
