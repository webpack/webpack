"use strict";

/** @import { f64, i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { MutablyBorrowed } from "../../../../tooling/ironclad/markers" */

class Remark {
	/**
	 * @param {string} text what it says
	 * @param {i32} at where
	 */
	constructor(text, at) {
		/** @type {string} */
		this.text = text;
		/** @type {i32} */
		this.at = at;
	}
}

/**
 * @typedef {object} ReadOptions
 * @property {("plain" | "marked")=} dialect which words it knows
 * @property {string[]=} kinds the kinds of words
 * @property {boolean=} strict whether it stops at once
 * @property {(boolean | "strip")=} types what becomes of types
 * @property {(number | "latest")=} version the edition
 * @property {f64 | undefined} scale what each length is multiplied by
 * @property {number[]=} ranges where to collect what it skipped
 * @property {Remark[]=} remarks where to collect remarks
 * @property {((text: string, code: string, at: i32) => void)=} report told of each problem
 * @property {((text: string) => i32)=} measure the length of a text
 */

/* eslint-disable prefer-destructuring -- a strict file reads one member at a time of an options object */
/**
 * @param {string} text a text
 * @param {ReadOptions=} options how to read it
 * @returns {string} what it read
 */
function read(text, options = {}) {
	const kinds = options.kinds;
	/** @type {MutablyBorrowed<number[]> | undefined} */
	const ranges = options.ranges;
	/** @type {MutablyBorrowed<Remark[]> | undefined} */
	const remarks = options.remarks;
	/** @type {f64 | undefined} */
	const scale = options.scale;
	const types = options.types;
	const version = options.version;
	let out = options.dialect === undefined ? "none" : options.dialect;
	if (options.strict) out += " strict";
	if (types === "strip") out += " strip";
	else if (types === undefined) out += " untyped";
	else out += types ? " typed" : " bare";
	if (version === undefined) out += " v?";
	else if (version === "latest") out += " latest";
	else out += version > 5 ? " new" : " old";
	if (scale !== undefined) out += ` x${String(scale)}`;
	if (kinds !== undefined) {
		for (const kind of kinds) out += ` ${kind}`;
	}
	for (let i = 0; i < text.length; i++) {
		if (text.charCodeAt(i) !== 33) continue;
		if (options.report !== undefined) options.report(text, "mark", i);
		if (ranges !== undefined) ranges.push(i, i + 1);
		if (remarks !== undefined) remarks.push(new Remark(`at ${String(i)}`, i));
	}
	if (options.measure !== undefined) {
		out += ` ${String(options.measure(out))}`;
	}
	return out;
}

/**
 * @param {string} text a text
 * @returns {string} what it read with no option
 */
function readPlain(text) {
	return read(text);
}

module.exports = { Remark, read, readPlain };
