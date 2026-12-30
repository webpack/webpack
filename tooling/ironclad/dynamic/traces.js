/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What `library/stacks.js` asks of the engine: the calls on its stack, as V8
 * gives them, looked up in what `sites.js` wrote. An item is a number whose
 * last three bits say what it is: a call of the program, by its site, one of
 * a function of the library, by its place in the table, or an interpreted one.
 */

const { INTERPRETED, lastUpTo, readSites } = require("./sites");

/** @import { SiteFunction, Sites } from "./sites.js" */

/** @typedef {NodeJS.CallSite & { getPosition: () => number }} EngineFrame */

const OF_PROGRAM = 0;
const OF_LIBRARY = 1;
const OF_INTERPRETED = 2;
const WASM = "wasm://";

/** @type {EngineFrame[]} */
let read = [];

/**
 * @param {Error} _error what was made to have a stack
 * @param {NodeJS.CallSite[]} sites the calls on that
 * @returns {string} nothing: they are kept as they are
 */
const keepSites = (_error, sites) => {
	read = /** @type {EngineFrame[]} */ (sites);
	return "";
};

/**
 * Reads the engine's stack.
 * @param {number} limit how many frames at most
 * @returns {EngineFrame[]} them, the last call first
 */
const readFrames = (limit) => {
	const { stackTraceLimit, prepareStackTrace } = Error;
	read = [];
	Error.stackTraceLimit = limit;
	Error.prepareStackTrace = keepSites;
	try {
		// Which has them prepared.
		String(new Error("stack").stack);
	} finally {
		Error.stackTraceLimit = stackTraceLimit;
		Error.prepareStackTrace = prepareStackTrace;
	}
	const frames = read;
	read = [];
	return frames;
};

/**
 * @param {WebAssembly.Module} program the program's module
 * @param {WebAssembly.Module | undefined} library the library's, when that is another one
 * @param {{ isStarting: () => boolean, writeString: (text: string) => bigint }} host whether the program's module was called first, and what gives the program a text
 * @returns {Record<string, (...args: number[]) => number | bigint>} the functions a program imports
 */
const traceImports = (program, library, { isStarting, writeString }) => {
	/** @type {Sites | null | undefined} */
	let own;
	/** @type {Sites | null} */
	let others = null;
	// The name of the program's module, when there are two: a stack read to its
	// end tells, as it starts in the one the host called.
	/** @type {string | undefined} */
	let programUrl;
	/** @type {number[]} */
	let items = [];

	/**
	 * @param {Sites} sites what is known of a module
	 * @param {number} position a place in it
	 * @returns {boolean} whether that is in a function with a name of its own, or such a function was put there
	 */
	const isKnown = ({ starts, ends, offsets }, position) => {
		const at = lastUpTo(starts, position);
		if (at !== -1 && position < ends[at]) return true;
		const call = lastUpTo(offsets, position);
		return call !== -1 && offsets[call] === position;
	};

	/**
	 * @param {EngineFrame} frame a call on the stack
	 * @returns {void}
	 */
	const addFrame = (frame) => {
		const position = frame.getPosition();
		// Most are of the runtime, whose names cost the most to ask for.
		if (
			!isKnown(/** @type {Sites} */ (own), position) &&
			(others === null || !isKnown(others, position))
		) {
			return;
		}
		const url = frame.getScriptNameOrSourceURL() || "";
		if (!url.startsWith(WASM)) return;
		const sites =
			others === null || url === programUrl
				? /** @type {Sites} */ (own)
				: others;
		const call = lastUpTo(sites.offsets, position);
		// Only a call that is there itself tells where its function is.
		if (call !== -1 && sites.offsets[call] === position) {
			for (let site = sites.siteAt[call]; site !== -1;) {
				items.push(site * 8 + OF_PROGRAM);
				site = sites.sites[site].parent;
			}
			return;
		}
		const at = lastUpTo(sites.starts, position);
		if (at === -1 || position >= sites.ends[at]) return;
		const place = sites.places[at];
		if (place === INTERPRETED) {
			items.push(OF_INTERPRETED);
		} else if (sites === others || place < sites.programStart) {
			items.push(place * 8 + OF_LIBRARY);
		}
	};

	/**
	 * @param {number} item a call of the program
	 * @returns {{ site: Sites["sites"][0], owner: SiteFunction, names: string[] }} what is known of it
	 */
	const lookUp = (item) => {
		const { sites, functions, names } = /** @type {Sites} */ (own);
		const site = sites[item / 8];
		return {
			site,
			owner: /** @type {SiteFunction} */ (functions.get(site.function)),
			names
		};
	};

	return {
		trace: (count) => {
			if (own === undefined) {
				own = readSites(program);
				if (library !== undefined) others = readSites(library);
			}
			items = [];
			if (own === null) return -1;
			if (count === 0) return 0;
			try {
				if (others !== null && programUrl === undefined) {
					const urls = readFrames(Infinity)
						.map((frame) => String(frame.getScriptNameOrSourceURL()))
						.filter((url) => url.startsWith(WASM));
					const first = urls[urls.length - 1];
					programUrl = isStarting() ? first : urls.find((url) => url !== first);
				}
				for (let limit = count * 2 + 8; ; limit *= 4) {
					const frames = readFrames(limit);
					items = [];
					for (const frame of frames) addFrame(frame);
					if (items.length >= count || frames.length < limit - 8) break;
				}
			} catch (err) {
				// Where the engine's own stack ends too nothing is known.
				if (!(err instanceof RangeError)) throw err;
				items = [];
			}
			items.length = Math.min(items.length, count);
			return items.length;
		},
		traceAt: (index) => items[index],
		traceStop: (place, stop) => {
			if (own === undefined || own === null) return -1;
			const stops = own.stops.get(place);
			const site = stops === undefined ? undefined : stops[stop];
			return site === undefined || site === -1 ? -1 : site * 8 + OF_PROGRAM;
		},
		// By the numbers of `library/stacks.js`.
		traceNumber: (item, what) => {
			const { programStart, recordsCalls, isAsked } = /** @type {Sites} */ (
				own
			);
			if (item === -1) {
				return [programStart, Number(recordsCalls), Number(isAsked)][what];
			}
			if (item % 8 === OF_LIBRARY) return (item - OF_LIBRARY) / 8;
			const { site, owner } = lookUp(item);
			return [
				owner.place,
				site.line + 1,
				site.column + 1,
				owner.flags,
				site.kind
			][what];
		},
		traceText: (item, what) => {
			const { site, owner, names } = lookUp(item);
			return writeString(
				names[[owner.file, owner.name, owner.home, site.on, site.method][what]]
			);
		}
	};
};

module.exports = { traceImports };
