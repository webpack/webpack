/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What the instrumentation handled against what ran: lines, statements,
 * functions and each kind of check. A check that never ran proves nothing, so
 * V8's block coverage of the instrumented code is mapped back to the source.
 */

const { fileURLToPath } = require("url");
const { alignColumns, checkLocations } = require("./runtime");
const { placeIn } = require("./tags");

/**
 * @typedef {object} CoveragePlan
 * @property {number[]} statements where each statement starts
 * @property {number[]} functions where each function starts
 * @property {number[]} drops where each binding dropped at its scope's end is declared
 * @property {number[]} callbacks where each call checked for a built-in callback starts
 * @property {number[]} positions where text was inserted, ascending
 * @property {number[]} shifts the length of all text inserted at or before each of `positions`
 */

/**
 * @typedef {object} CheckLocation
 * @property {string} file file it is written in
 * @property {number} line 1-based line
 * @property {number} column 1-based column
 */

/**
 * @typedef {object} Script
 * @property {string} file name sites are reported under
 * @property {string} code its source, maybe with types for its ownership tags
 * @property {number[]} lineStarts offset of each line's first character
 * @property {CoveragePlan} plan what was instrumented
 */

/**
 * @typedef {object} CoverageRange
 * @property {number} startOffset first character
 * @property {number} endOffset one past the last character
 * @property {number} count how often it ran
 */

/**
 * @typedef {object} Tally
 * @property {number} instrumented how many were instrumented
 * @property {number} ran how many of those ran
 */

/** @typedef {Map<string, Tally>} Tallies */

const SOURCE_KINDS = ["lines", "statements", "functions"];

/** @type {Map<string, Script>} by the file's absolute path */
const scripts = new Map();

/** @type {import("inspector").Session | undefined} */
let session;

/**
 * Starts V8's block coverage; files loaded before it are not covered.
 * @returns {void}
 */
const start = () => {
	const { Session } = require("inspector");

	session = new Session();
	session.connect();
	session.post("Profiler.enable");
	session.post("Profiler.startPreciseCoverage", {
		callCount: true,
		detailed: true
	});
};

/**
 * @param {string} file name sites are reported under
 * @param {string} filename the file's absolute path
 * @param {string} code its source, as written
 * @param {CoveragePlan} plan what was instrumented in it
 * @returns {void}
 */
const defineScript = (file, filename, code, plan) => {
	if (session === undefined) return;
	const lineStarts = [0];
	for (
		let index = code.indexOf("\n");
		index !== -1;
		index = code.indexOf("\n", index + 1)
	) {
		lineStarts.push(index + 1);
	}
	scripts.set(filename, { file, code, lineStarts, plan });
};

/**
 * @param {number[]} sorted ascending numbers
 * @param {number} value what to look up
 * @returns {number} the index of the last number at most `value`, `-1` for none
 */
const lastAtMost = (sorted, value) => {
	let low = 0;
	let high = sorted.length - 1;
	let found = -1;
	while (low <= high) {
		const middle = (low + high) >> 1;
		if (sorted[middle] <= value) {
			found = middle;
			low = middle + 1;
		} else {
			high = middle - 1;
		}
	}
	return found;
};

/**
 * @param {CoveragePlan} plan what was inserted
 * @param {number} position an offset into the source as written
 * @returns {number} the same character's offset in the instrumented code
 */
const instrumentedOffset = (plan, position) => {
	const index = lastAtMost(plan.positions, position);
	return index === -1 ? position : position + plan.shifts[index];
};

/**
 * @param {CoverageRange[]} ranges every range V8 reported for one file
 * @param {number[]} offsets offsets into the instrumented code
 * @returns {boolean[]} whether each offset ran, by its innermost range
 */
const ranAt = (ranges, offsets) => {
	const sortedRanges = [...ranges].sort(
		(a, b) => a.startOffset - b.startOffset || b.endOffset - a.endOffset
	);
	const order = offsets
		.map((offset, index) => index)
		.sort((a, b) => offsets[a] - offsets[b]);
	/** @type {boolean[]} */
	const ran = Array.from({ length: offsets.length }, () => false);
	/** @type {CoverageRange[]} */
	const open = [];
	let next = 0;
	for (const index of order) {
		const offset = offsets[index];
		while (
			next < sortedRanges.length &&
			sortedRanges[next].startOffset <= offset
		) {
			open.push(sortedRanges[next++]);
		}
		while (open.length > 0 && open[open.length - 1].endOffset <= offset) {
			open.pop();
		}
		ran[index] = open.length > 0 && open[open.length - 1].count > 0;
	}
	return ran;
};

/**
 * @param {Tallies} tallies what to add to
 * @param {string} kind what was counted
 * @param {boolean[]} ran whether each one ran
 * @returns {void}
 */
const add = (tallies, kind, ran) => {
	const tally = tallies.get(kind) || { instrumented: 0, ran: 0 };
	tally.instrumented += ran.length;
	for (const each of ran) if (each) tally.ran++;
	tallies.set(kind, tally);
};

/**
 * Takes the coverage and stops it.
 * @returns {Promise<Map<string, Tallies>>} by file, then by kind
 */
const take = () =>
	new Promise((resolve, reject) => {
		const checks = checkLocations();
		const current = /** @type {import("inspector").Session} */ (session);
		current.post("Profiler.takePreciseCoverage", (err, coverage) => {
			current.disconnect();
			session = undefined;
			if (err) {
				reject(err);
				return;
			}
			/** @type {Map<string, Map<string, CheckLocation[]>>} */
			const checksByFile = new Map();
			for (const [kind, locations] of checks) {
				for (const location of locations) {
					let byKind = checksByFile.get(location.file);
					if (byKind === undefined) {
						byKind = new Map();
						checksByFile.set(location.file, byKind);
					}
					const list = byKind.get(kind) || [];
					list.push(location);
					byKind.set(kind, list);
				}
			}
			/** @type {Map<string, Tallies>} */
			const byFile = new Map();
			for (const result of coverage.result) {
				const filename = result.url.startsWith("file:")
					? fileURLToPath(result.url)
					: result.url;
				const script = scripts.get(filename);
				if (script === undefined) continue;
				const { file, code, lineStarts, plan } = script;
				/** @type {CoverageRange[]} */
				const ranges = [];
				for (const fn of result.functions) ranges.push(...fn.ranges);
				/**
				 * @param {number[]} positions offsets into the source as written
				 * @returns {boolean[]} whether each ran
				 */
				const ran = (positions) =>
					ranAt(
						ranges,
						positions.map((position) => instrumentedOffset(plan, position))
					);
				/** @type {Tallies} */
				const tallies = new Map();
				const statements = ran(plan.statements);
				/** @type {Map<number, boolean>} */
				const lines = new Map();
				for (const [index, position] of plan.statements.entries()) {
					const line = lastAtMost(lineStarts, position);
					lines.set(line, lines.get(line) || statements[index]);
				}
				add(tallies, "lines", [...lines.values()]);
				add(tallies, "statements", statements);
				add(tallies, "functions", ran(plan.functions));
				const byKind =
					checksByFile.get(file) ||
					/** @type {Map<string, CheckLocation[]>} */ (new Map());
				for (const kind of checks.keys()) {
					const positions = (byKind.get(kind) || []).map((location) =>
						placeIn(code, lineStarts, location)
					);
					add(tallies, kind, ran(positions));
				}
				add(tallies, "drops", ran(plan.drops));
				add(tallies, "callbacks", ran(plan.callbacks));
				byFile.set(file, tallies);
			}
			resolve(byFile);
		});
	});

/**
 * @param {number} value a count
 * @returns {string} it with thousands separated
 */
const thousands = (value) => value.toLocaleString("en-US");

/**
 * @param {Tally} tally a count
 * @returns {string} `ran of instrumented`
 */
const ratio = (tally) =>
	`${thousands(tally.ran)} of ${thousands(tally.instrumented)}`;

/**
 * @param {Tally} tally a count
 * @returns {string} the share that ran
 */
const percent = (tally) =>
	tally.instrumented === 0
		? "-"
		: `${((tally.ran / tally.instrumented) * 100).toFixed(1)}%`;

/**
 * @param {Map<string, Tallies>} byFile what `take` returned
 * @returns {string} the totals, then each file where something never ran
 */
const format = (byFile) => {
	/** @type {Tallies} */
	const total = new Map();
	for (const tallies of byFile.values()) {
		for (const [kind, tally] of tallies) {
			const sum = total.get(kind) || { instrumented: 0, ran: 0 };
			sum.instrumented += tally.instrumented;
			sum.ran += tally.ran;
			total.set(kind, sum);
		}
	}
	const kinds = [...total.keys()];
	const lines = [
		`coverage: what ran of what was instrumented, in ${thousands(byFile.size)} file${
			byFile.size === 1 ? "" : "s"
		}`,
		...alignColumns([
			["", "ran", "share"],
			...kinds.map((kind) => [
				kind,
				ratio(/** @type {Tally} */ (total.get(kind))),
				percent(/** @type {Tally} */ (total.get(kind)))
			])
		])
			.slice(1)
			.map((row) => `  ${row}`)
	];
	const checkKinds = kinds.filter((kind) => !SOURCE_KINDS.includes(kind));
	/**
	 * @param {Tallies} tallies one file's counts
	 * @returns {Tally} its checks, summed
	 */
	const checksOf = (tallies) => {
		const sum = { instrumented: 0, ran: 0 };
		for (const kind of checkKinds) {
			const tally = /** @type {Tally} */ (tallies.get(kind));
			sum.instrumented += tally.instrumented;
			sum.ran += tally.ran;
		}
		return sum;
	};
	const notRun = [...byFile]
		.filter(([, tallies]) =>
			[...tallies.values()].some((tally) => tally.ran < tally.instrumented)
		)
		.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
	if (notRun.length > 0) {
		lines.push(
			"",
			"never ran, by file:",
			...alignColumns([
				["file", "statements", "functions", "checks"],
				...notRun.map(([file, tallies]) => [
					file,
					ratio(/** @type {Tally} */ (tallies.get("statements"))),
					ratio(/** @type {Tally} */ (tallies.get("functions"))),
					ratio(checksOf(tallies))
				])
			]).map((row) => `  ${row}`)
		);
	}
	return lines.join("\n");
};

module.exports = { defineScript, format, start, take };
