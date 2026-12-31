/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Where the calls of a compiled program stand in its source, which only
 * `error.stack` reads: a section of its binary, past the code, that the host
 * looks a frame of WebAssembly's own stack up in. Running code pays nothing.
 */

const { isTypeScript, locationsOf } = require("../externals");
const { asksForCalls } = require("./reach");

/** @import { Site, WrittenProgram } from "./emit.js" */
/** @import { LoweredFunction, Unit } from "./lower.js" */

/**
 * A function's code in a binary.
 * @typedef {object} CodeRange
 * @property {number} start where it starts in the binary
 * @property {number} end where it ends
 * @property {string} name its name
 */

/**
 * A function of a program, as a frame shows it.
 * @typedef {object} SiteFunction
 * @property {number} place its place in the table
 * @property {number} file its file's place among the names
 * @property {number} name its name's
 * @property {number} home the name's of the class it is a method of
 * @property {number} flags some of `FUNCTION_*`
 */

/**
 * What the section holds, read.
 * @typedef {object} Sites
 * @property {string[]} names every name
 * @property {Int32Array} starts where the code of each function that has a place starts
 * @property {Int32Array} ends where it ends
 * @property {Int32Array} places its place in the table
 * @property {number} programStart the place in the table of the program's first function
 * @property {boolean} recordsCalls whether each call of the program leaves a record
 * @property {boolean} isAsked whether the program's own source asks for the calls of an error
 * @property {Map<number, SiteFunction>} functions the program's functions, by their place in the table
 * @property {{ function: number, line: number, column: number, kind: number, on: number, method: number, parent: number }[]} sites the calls, each function by its place in the table
 * @property {Int32Array} offsets where the instruction of each call is
 * @property {Int32Array} siteAt the site of each
 * @property {Map<number, number[]>} stops the sites a function stops at, by its place in the table
 */

const SECTION = "ironclad.sites";
// Stands for a place in the table: of the function that runs interpreted ones.
const INTERPRETED = -2;
const FUNCTION_STRICT = 1;
const FUNCTION_ASYNC = 2;
const FUNCTION_ENTRY = 4;
const IS_ASYNC = 8192;
const SITE_OTHER = 0;
const SITE_METHOD = 3;
const CODE_SECTION = 10;
const IMPORT_SECTION = 2;
const DIGITS =
	"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

/**
 * Reads numbers and texts as WebAssembly and `Writer` write them.
 */
class Reader {
	/**
	 * @param {Uint8Array} bytes what is read
	 * @param {number=} at where from
	 */
	constructor(bytes, at = 0) {
		/** @type {Uint8Array} */
		this.bytes = bytes;
		/** @type {number} */
		this.at = at;
	}

	/**
	 * @returns {number} an integer that is not negative
	 */
	number() {
		let value = 0;
		for (let scale = 1; ; scale *= 128) {
			const byte = this.bytes[this.at++];
			value += (byte & 127) * scale;
			if (byte < 128) return value;
		}
	}

	/**
	 * @returns {number} an integer
	 */
	signed() {
		const value = this.number();
		return value % 2 === 0 ? value / 2 : -(value + 1) / 2;
	}

	/**
	 * @returns {string} a text
	 */
	text() {
		const length = this.number();
		this.at += length;
		return Buffer.from(
			this.bytes.buffer,
			this.bytes.byteOffset + this.at - length,
			length
		).toString();
	}
}

/**
 * Writes what `Reader` reads.
 */
class Writer {
	constructor() {
		/** @type {number[]} */
		this.bytes = [];
	}

	/**
	 * @param {number} value an integer that is not negative
	 * @returns {void}
	 */
	number(value) {
		let rest = value;
		while (rest > 127) {
			this.bytes.push((rest % 128) + 128);
			rest = Math.floor(rest / 128);
		}
		this.bytes.push(rest);
	}

	/**
	 * @param {number} value an integer
	 * @returns {void}
	 */
	signed(value) {
		this.number(value < 0 ? -2 * value - 1 : 2 * value);
	}

	/**
	 * @param {string} text a text
	 * @returns {void}
	 */
	text(text) {
		const bytes = Buffer.from(text);
		this.number(bytes.length);
		for (const byte of bytes) this.bytes.push(byte);
	}
}

/**
 * @param {Uint8Array} binary a module
 * @returns {{ ranges: CodeRange[], sections: Map<string, [number, number]> }} its functions' code, in order, and where each section with a name is
 */
const readRanges = (binary) => {
	const reader = new Reader(binary, 8);
	/** @type {CodeRange[]} */
	const ranges = [];
	/** @type {Map<string, [number, number]>} */
	const sections = new Map();
	let imported = 0;
	while (reader.at < binary.length) {
		const start = reader.at;
		const id = binary[reader.at++];
		const size = reader.number();
		const end = reader.at + size;
		if (id === IMPORT_SECTION) {
			const imports = /** @type {Uint8Array<ArrayBuffer>} */ (binary);
			imported = WebAssembly.Module.imports(
				new WebAssembly.Module(imports)
			).filter(({ kind }) => kind === "function").length;
		} else if (id === CODE_SECTION) {
			for (let count = reader.number(); count > 0; count--) {
				const length = reader.number();
				ranges.push({ start: reader.at, end: reader.at + length, name: "" });
				reader.at += length;
			}
		} else if (id === 0) {
			const section = reader.text();
			sections.set(section, [start, end]);
			// Any other one is passed over.
			if (section !== "name") reader.at = end;
			while (reader.at < end) {
				const kind = binary[reader.at++];
				const next = reader.number() + reader.at;
				if (kind === 1) {
					for (let count = reader.number(); count > 0; count--) {
						const index = reader.number() - imported;
						const name = reader.text();
						if (index >= 0) ranges[index].name = name;
					}
				}
				reader.at = next;
			}
		}
		reader.at = end;
	}
	return { ranges, sections };
};

/**
 * @param {string} sourceMap what Binaryen writes: for each instruction with a site, that one as a line
 * @returns {{ offset: number, site: number }[]} where the code of a site starts, `-1` for code of none
 */
const readSourceMap = (sourceMap) => {
	/** @type {{ mappings: string }} */
	const { mappings } = JSON.parse(sourceMap);
	/** @type {{ offset: number, site: number }[]} */
	const found = [];
	let offset = 0;
	let line = 0;
	for (const segment of mappings.split(",")) {
		/** @type {number[]} */
		const fields = [];
		let value = 0;
		let shift = 0;
		for (const digit of segment) {
			const bits = DIGITS.indexOf(digit);
			value |= (bits & 31) << shift;
			shift += 5;
			if (bits < 32) {
				fields.push(value & 1 ? -(value >>> 1) : value >>> 1);
				value = 0;
				shift = 0;
			}
		}
		if (fields.length === 0) continue;
		offset += fields[0];
		if (fields.length > 1) line += fields[2];
		found.push({ offset, site: fields.length > 1 ? line - 1 : -1 });
	}
	return found;
};

/**
 * Finds, for code Binaryen put in another function, the call that was of it.
 */
class Callers {
	/**
	 * @param {WrittenProgram} emitter what wrote the program
	 */
	constructor(emitter) {
		/** @type {Site[]} */
		this.sites = emitter.sites;
		/** @type {Map<number, Set<number>>} */
		this.callers = emitter.callers;
		/** @type {Map<string, number>} */
		this.known = new Map();
	}

	/**
	 * @param {number} place a site
	 * @returns {number} the last one of those it was put in place of, or itself
	 */
	rootOf(place) {
		let at = place;
		while (this.sites[at].parent !== -1) at = this.sites[at].parent;
		return at;
	}

	/**
	 * @param {number} from a function's place
	 * @param {number} to the place of the function its code is in
	 * @param {Set<number>} left the sites that function still calls something at
	 * @param {number[]} seen the functions in between
	 * @returns {number[][]} each way it can have got there, as sites
	 */
	waysTo(from, to, left, seen) {
		/** @type {number[][]} */
		const ways = [];
		for (const site of this.callers.get(from) || []) {
			const { function: caller } = this.sites[this.rootOf(site)];
			if (caller === to) {
				ways.push([site]);
			} else if (!seen.includes(caller) && seen.length < 4) {
				for (const way of this.waysTo(caller, to, left, [...seen, caller])) {
					ways.push([site, ...way]);
				}
			}
			if (ways.length > 8) break;
		}
		// A call still there was not replaced, most likely.
		const gone = ways.filter((way) => !left.has(way[0]));
		return gone.length === 1 ? gone : ways;
	}

	/**
	 * @param {number} site the site of some code
	 * @param {number} to the place of the function that code is in
	 * @param {Set<number>} left the sites that function still calls something at
	 * @returns {number} the site with the calls it was put in place of, the last one of them nowhere when nothing tells which
	 */
	siteIn(site, to, left) {
		const root = this.rootOf(site);
		const { function: from } = this.sites[root];
		if (from === to || to === -1) return site;
		const key = `${site} ${to}`;
		const known = this.known.get(key);
		if (known !== undefined) return known;
		const ways = this.waysTo(from, to, left, [from]);
		let made;
		if (ways.length !== 1) {
			// The function is known, and not where it called this one.
			const lost = this.sites.push({
				function: to,
				at: -1,
				kind: SITE_OTHER,
				on: "",
				method: "",
				parent: -1
			});
			made = this.under(site, lost - 1);
		} else {
			let parent = -1;
			for (const place of ways[0].reverse()) parent = this.under(place, parent);
			made = this.under(site, parent);
		}
		this.known.set(key, made);
		return made;
	}

	/**
	 * @param {number} place a site
	 * @param {number} parent what its last one is put under
	 * @returns {number} the site put there
	 */
	under(place, parent) {
		if (parent === -1) return place;
		const site = this.sites[place];
		return (
			this.sites.push({
				...site,
				parent: site.parent === -1 ? parent : this.under(site.parent, parent)
			}) - 1
		);
	}
}

/**
 * @param {string} code a source
 * @returns {number[]} where each of its lines starts
 */
const lineStarts = (code) => {
	const starts = [0];
	const breaks = /\r\n|[\n\r\u2028\u2029]/g;
	while (breaks.test(code)) starts.push(breaks.lastIndex);
	return starts;
};

/**
 * @param {ArrayLike<number>} sorted numbers in order
 * @param {number} value a number
 * @returns {number} the place of the last one that is not greater, `-1` for none
 */
const lastUpTo = (sorted, value) => {
	let from = 0;
	let to = sorted.length;
	while (from < to) {
		const middle = (from + to) >> 1;
		if (sorted[middle] <= value) from = middle + 1;
		else to = middle;
	}
	return from - 1;
};

/**
 * Writes the section of a module.
 * @param {Uint8Array} binary the module, its functions named
 * @param {string} sourceMap what Binaryen wrote with it
 * @param {{ emitter: WrittenProgram, units: Unit[], tableBase: number } | null} program what wrote the program, its files and the place of its first function in the table; `null` for the library alone
 * @param {boolean} keepNames whether the module keeps the names
 * @returns {Uint8Array<ArrayBuffer>} the module with it
 */
const addSites = (binary, sourceMap, program, keepNames) => {
	const { ranges, sections } = readRanges(binary);
	const writer = new Writer();
	/** @type {Map<string, number>} */
	const names = new Map([["", 0]]);
	const nameOf = (/** @type {string} */ text) => {
		let place = names.get(text);
		if (place === undefined) {
			place = names.size;
			names.set(text, place);
		}
		return place;
	};
	const base = program === null ? 0 : program.tableBase;
	const placed = ranges
		.map(({ start, end, name }) => {
			const found = /^(library|program):(\d+):/.exec(name);
			if (name === "library:interpreted") {
				return { start, end, place: INTERPRETED };
			}
			return {
				start,
				end,
				place:
					found === null
						? -1
						: Number(found[2]) + (found[1] === "program" ? base : 0)
			};
		})
		.filter(({ place }) => place !== -1);
	writer.number(placed.length);
	let last = 0;
	let lastPlace = 0;
	for (const { start, end, place } of placed) {
		writer.number(start - last);
		writer.number(end - start);
		writer.signed(place - lastPlace);
		last = end;
		lastPlace = place;
	}
	writer.number(base);
	if (program !== null) {
		writeProgram(writer, { ...program, placed, nameOf }, sourceMap);
	}
	const head = new Writer();
	head.text(SECTION);
	head.number(names.size);
	for (const name of names.keys()) head.text(name);
	const size = new Writer();
	size.number(head.bytes.length + writer.bytes.length);
	/** @type {Uint8Array[]} */
	const kept = [];
	let from = 0;
	// What says where the map is goes, as does what the library had alone.
	const dropped = ["sourceMappingURL", SECTION, ...(keepNames ? [] : ["name"])];
	for (const [name, [start, end]] of sections) {
		if (!dropped.includes(name)) continue;
		kept.push(binary.subarray(from, start));
		from = end;
	}
	return new Uint8Array(
		Buffer.concat([
			...kept,
			binary.subarray(from),
			Buffer.from([0, ...size.bytes]),
			Buffer.from(head.bytes),
			Buffer.from(writer.bytes)
		])
	);
};

/**
 * Writes a program's functions, sites and code.
 * @param {Writer} writer where to
 * @param {{ emitter: WrittenProgram, units: Unit[], tableBase: number, placed: { start: number, end: number, place: number }[], nameOf: (text: string) => number }} program what `addSites` is given, the functions placed, and what gives a name's place
 * @param {string} sourceMap what Binaryen wrote with it
 * @returns {void}
 */
const writeProgram = (
	writer,
	{ emitter, units, tableBase, placed, nameOf },
	sourceMap
) => {
	const { functions, entries, recordsCalls } = emitter.program;
	const starts = placed.map(({ start }) => start);
	const ownerOf = (/** @type {number} */ offset) => {
		const at = lastUpTo(starts, offset);
		return at === -1 || offset >= placed[at].end
			? -1
			: placed[at].place - tableBase;
	};
	const helped = new Set(
		[...emitter.helpers.values()].flatMap(({ sites }) => [...sites])
	);
	/** @type {Map<number, Set<number>>} */
	const left = new Map();
	const found = readSourceMap(sourceMap)
		.filter(({ site }) => {
			if (site === -1) return false;
			// What of a library of Node.js runs is none of the program's own.
			const { place = -1 } = functions[emitter.sites[site].function];
			return place === -1 || !units[place].isLibrary;
		})
		// What a function that is called there does is not in the source.
		.filter(({ offset, site }) => ownerOf(offset) !== -1 || !helped.has(site))
		.map(({ offset, site }) => {
			const owner = ownerOf(offset);
			const inside = left.get(owner) || new Set();
			left.set(owner, inside.add(site));
			return { offset, site, owner };
		});
	const callers = new Callers(emitter);
	/** @type {Map<number, number>} */
	const written = new Map();
	/** @type {number[]} */
	const order = [];
	const placeOf = (/** @type {number} */ site) => {
		const known = written.get(site);
		if (known !== undefined) return known;
		const { parent } = emitter.sites[site];
		if (parent !== -1) placeOf(parent);
		written.set(site, order.length);
		return order.push(site) - 1;
	};
	const calls = found.map(({ offset, site, owner }) => ({
		offset,
		place: placeOf(
			callers.siteIn(site, owner, /** @type {Set<number>} */ (left.get(owner)))
		)
	}));
	const stops = [...emitter.stops].map(
		([place, sites]) =>
			/** @type {[number, number[]]} */ ([
				place,
				Array.from(sites, (site) =>
					site === undefined ? 0 : placeOf(site) + 1
				)
			])
	);
	const used = new Set(order.map((site) => emitter.sites[site].function));
	const unitOf = ({ place = -1 }) => units[place];
	writer.number(
		(recordsCalls ? 1 : 0) + (asksForCalls(emitter.program) ? 2 : 0)
	);
	writer.number(used.size);
	for (const place of used) {
		/** @type {LoweredFunction} */
		const lowered = functions[place];
		const { name, shown = name, home = "", flags, isStrict } = lowered;
		const unit = unitOf(lowered);
		writer.number(place);
		// Node.js names a module by its address.
		writer.number(
			nameOf(
				unit === undefined
					? ""
					: (unit.goal === "module" && unit.meta && unit.meta.url) || unit.file
			)
		);
		writer.number(nameOf(shown));
		writer.number(nameOf(home));
		writer.number(
			(isStrict ? FUNCTION_STRICT : 0) |
				((flags & IS_ASYNC) === 0 ? 0 : FUNCTION_ASYNC) |
				(entries.includes(place) ? FUNCTION_ENTRY : 0)
		);
	}
	/** @type {Map<Unit, number[]>} */
	const lines = new Map();
	writer.number(order.length);
	let lastFunction = 0;
	let lastLine = 0;
	for (const site of order) {
		const {
			function: place,
			at,
			kind,
			on,
			method,
			parent
		} = emitter.sites[site];
		const unit = unitOf(functions[place]);
		// None, which is read as line 0.
		let line = -1;
		let column = 0;
		if (unit !== undefined && at !== -1) {
			const locations = isTypeScript(unit.file)
				? locationsOf(unit.code, unit.file, unit.isStrict === true)
				: null;
			let unitLines = lines.get(unit);
			if (unitLines === undefined) {
				unitLines = lineStarts(unit.code);
				lines.set(unit, unitLines);
			}
			line = lastUpTo(unitLines, at);
			column = at - unitLines[line];
			if (locations !== null) {
				({ line, column } = locations.get(at));
				line--;
			}
		}
		writer.signed(place - lastFunction);
		writer.signed(line - lastLine);
		writer.number(column);
		writer.number(kind + (parent === -1 ? 0 : 4));
		if (kind === SITE_METHOD) {
			writer.number(nameOf(on));
			writer.number(nameOf(method));
		}
		if (parent !== -1) writer.number(placeOf(parent));
		lastFunction = place;
		lastLine = line;
	}
	writer.number(calls.length);
	let last = 0;
	let lastPlace = 0;
	for (const { offset, place } of calls) {
		writer.number(offset - last);
		writer.signed(place - lastPlace);
		last = offset;
		lastPlace = place + 1;
	}
	writer.number(stops.length);
	for (const [place, sites] of stops) {
		writer.number(place);
		writer.number(sites.length);
		for (const site of sites) writer.number(site);
	}
};

/**
 * @param {WebAssembly.Module} module a module
 * @returns {boolean} whether it says where its calls stand
 */
const hasSites = (module) =>
	WebAssembly.Module.customSections(module, SECTION).length > 0;

/**
 * @param {WebAssembly.Module} module a module
 * @returns {Sites | null} what its section holds, `null` without one
 */
const readSites = (module) => {
	const [section] = WebAssembly.Module.customSections(module, SECTION);
	if (section === undefined) return null;
	const reader = new Reader(new Uint8Array(section));
	const names = Array.from({ length: reader.number() }, () => reader.text());
	const count = reader.number();
	const starts = new Int32Array(count);
	const ends = new Int32Array(count);
	const places = new Int32Array(count);
	let last = 0;
	let lastPlace = 0;
	for (let i = 0; i < count; i++) {
		starts[i] = last + reader.number();
		last = ends[i] = starts[i] + reader.number();
		lastPlace = places[i] = lastPlace + reader.signed();
	}
	const programStart = reader.number();
	/** @type {Sites} */
	const sites = {
		names,
		starts,
		ends,
		places,
		programStart,
		recordsCalls: false,
		isAsked: false,
		functions: new Map(),
		sites: [],
		offsets: new Int32Array(0),
		siteAt: new Int32Array(0),
		stops: new Map()
	};
	if (reader.at === reader.bytes.length) return sites;
	const asks = reader.number();
	sites.recordsCalls = (asks & 1) !== 0;
	sites.isAsked = (asks & 2) !== 0;
	for (let i = reader.number(); i > 0; i--) {
		const place = reader.number() + programStart;
		sites.functions.set(place, {
			place,
			file: reader.number(),
			name: reader.number(),
			home: reader.number(),
			flags: reader.number()
		});
	}
	let lastFunction = programStart;
	let lastLine = 0;
	for (let i = reader.number(); i > 0; i--) {
		lastFunction += reader.signed();
		lastLine += reader.signed();
		const column = reader.number();
		const kind = reader.number();
		const isMethod = (kind & 3) === SITE_METHOD;
		sites.sites.push({
			function: lastFunction,
			line: lastLine,
			column,
			kind: kind & 3,
			on: isMethod ? reader.number() : 0,
			method: isMethod ? reader.number() : 0,
			parent: kind > 3 ? reader.number() : -1
		});
	}
	const calls = reader.number();
	sites.offsets = new Int32Array(calls);
	sites.siteAt = new Int32Array(calls);
	last = 0;
	lastPlace = 0;
	for (let i = 0; i < calls; i++) {
		last = sites.offsets[i] = last + reader.number();
		lastPlace = sites.siteAt[i] = lastPlace + reader.signed();
		lastPlace++;
	}
	for (let i = reader.number(); i > 0; i--) {
		const place = reader.number() + programStart;
		sites.stops.set(
			place,
			Array.from({ length: reader.number() }, () => reader.number() - 1)
		);
	}
	return sites;
};

module.exports = {
	FUNCTION_ASYNC,
	FUNCTION_ENTRY,
	FUNCTION_STRICT,
	INTERPRETED,
	addSites,
	hasSites,
	lastUpTo,
	readSites
};
