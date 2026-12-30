/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Data a module holds until its code asks for it, so that what nothing asks
 * for goes with the code that would have.
 */

/** @typedef {import("binaryen").default.Module} BinaryenModule */
/** @import { Binaryen } from "./emit.js" */

/**
 * The functions of Binaryen's C interface used here, which its JavaScript one
 * gives no name for.
 * @typedef {object} RawBinaryen
 * @property {(bytes: number) => number} _malloc
 * @property {(address: number) => void} _free
 * @property {(address: number, value: number) => void} __i32_store8
 * @property {(module: number, name: number, memory: number, isPassive: boolean, offset: number, data: number, size: number) => void} _BinaryenAddDataSegment
 */

// A string literal's header: the count that never changes, its length and how
// wide its units are, see `strings.js`.
const LITERAL_HEADER = "\\ff\\ff\\ff\\ff";
const HEADER_BYTES = 12;
// How the text of a module writes the bytes it has a letter for.
const ESCAPES = new Map([
	["\\t", "\t"],
	["\\n", "\n"],
	["\\r", "\r"]
]);
// What a shorter literal would save is less than the function that fills it in.
const SMALLEST_TABLE = 256;

/**
 * `setMemory` adds none to a module that was read back, whose memory it
 * would replace.
 * @param {BinaryenModule} module a module with a memory
 * @param {Binaryen} binaryen Binaryen
 * @param {string} name the segment's name
 * @param {Uint8Array} bytes what it holds
 * @returns {void}
 */
const addPassiveData = (module, binaryen, name, bytes) => {
	const raw = /** @type {RawBinaryen} */ (/** @type {unknown} */ (binaryen));
	const copyOf = (/** @type {Uint8Array} */ from) => {
		const at = raw._malloc(from.length);
		for (let i = 0; i < from.length; i++) raw.__i32_store8(at + i, from[i]);
		return at;
	};
	const text = copyOf(Buffer.from(`${name}\0`));
	const data = copyOf(bytes);
	raw._BinaryenAddDataSegment(
		/** @type {{ ptr: number }} */ (/** @type {unknown} */ (module)).ptr,
		text,
		0,
		true,
		0,
		data,
		bytes.length
	);
	raw._free(data);
	raw._free(text);
};

/**
 * @param {string} data a segment's bytes, as Binaryen writes them
 * @param {number} length how many there are
 * @returns {boolean} whether they are one string literal and no other data after it
 */
const isLiteral = (data, length) => {
	if (length < SMALLEST_TABLE || !data.startsWith(LITERAL_HEADER)) return false;
	const header = Buffer.from(
		(data.match(/\\(?:[\da-f]{2}|.)|[^\\]/g) || [])
			.slice(0, HEADER_BYTES)
			.map((unit) =>
				unit.length === 3
					? Number.parseInt(unit.slice(1), 16)
					: (ESCAPES.get(unit) || unit.slice(-1)).charCodeAt(0)
			)
	);
	// Top-level code run ahead leaves one segment of all that is near.
	const end = HEADER_BYTES + header.readInt32LE(4) * header.readUInt8(8);
	return length <= ((end + 7) & -8);
};

/**
 * Has each long string literal of a module copied into its place the first
 * time code asks for its address, not as the module starts.
 * @param {string} text a module, as Binaryen writes it
 * @returns {string} it with a function in place of each such address
 */
const fillOnUse = (text) => {
	/** @type {Map<number, string>} */
	const tables = new Map();
	const withTables = text.replace(
		/^ \(data (\S+) \(i32\.const (\d+)\) "((?:[^"\\]|\\.)*)"\)$/gm,
		(whole, name, address, data) => {
			const length = data.replace(/\\(?:[\da-f]{2}|.)/g, "_").length;
			if (!isLiteral(data, length)) return whole;
			const start = Number(address);
			const table = `$literal:${start}`;
			tables.set(start, table);
			// Its header is there once it is.
			return ` (data ${name} "${data}")
 (func ${table} (result i32)
  (if (i32.eqz (i32.load (i32.const ${start})))
   (then (memory.init ${name} (i32.const ${start}) (i32.const 0) (i32.const ${length}))))
  (i32.const ${start}))`;
		}
	);
	return withTables.replace(/\(i32\.const (\d+)\)/g, (whole, digits, at) => {
		const address = Number(digits);
		if (isOwn(withTables, at)) return whole;
		for (const [start, table] of tables) {
			if (address === start) return `(call ${table})`;
			// Where optimized code starts to read: its length, or its first units.
			if (address > start && address <= start + HEADER_BYTES) {
				return `(i32.add (call ${table}) (i32.const ${address - start}))`;
			}
		}
		return whole;
	});
};

/**
 * @param {string} text a module's text
 * @param {number} at where a constant is
 * @returns {boolean} whether that is in a function `fillOnUse` wrote, or outside every function
 */
const isOwn = (text, at) => {
	const start = text.lastIndexOf("\n (", at);
	return (
		!text.startsWith("(func ", start + 2) ||
		text.startsWith("(func $literal:", start + 2)
	);
};

module.exports = { addPassiveData, fillOnUse };
