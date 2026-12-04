/*
	MIT License http://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The runtime half of ironclad: every instrumented allocation registers here,
 * and what the garbage collector never reclaims is what survived.
 *
 * `register` is given the site id and nothing else. A held value that reaches
 * the tracked object pins it forever, so every object would read as surviving.
 */

/**
 * @typedef {object} Site
 * @property {string} file file the allocation is written in
 * @property {number} line 1-based line
 * @property {number} column 1-based column
 * @property {string} kind the expression that allocates
 * @property {string | null} declared marker written on it, when there is one
 * @property {number} allocated times it ran
 * @property {number} finalized times the collector reclaimed what it produced
 */

/**
 * `FinalizationRegistry` is declared in an ES2021 lib this repository's
 * `tsconfig` does not include, so it is read off the global.
 * @typedef {object} Registry
 * @property {(target: object, held: number) => void} register
 */

/** @type {Site[]} */
const sites = [];

const Registry =
	/**
	 * @type {{
	 *   FinalizationRegistry: new (onFinalize: (held: number) => void) => Registry
	 * }}
	 */
	(/** @type {unknown} */ (globalThis)).FinalizationRegistry;

const registry = new Registry((id) => {
	sites[id].finalized++;
});

/**
 * @param {{ file: string, line: number, column: number, kind: string, declared: string | null }} descriptor where and what
 * @returns {number} the id the instrumented code passes back
 */
const defineSite = (descriptor) => {
	sites.push({
		file: descriptor.file,
		line: descriptor.line,
		column: descriptor.column,
		kind: descriptor.kind,
		declared: descriptor.declared,
		allocated: 0,
		finalized: 0
	});
	return sites.length - 1;
};

/**
 * Wraps an allocation. On the hot path of every instrumented expression, so it
 * does one array index and one `register` call and nothing else.
 * @template T
 * @param {T} value the freshly allocated object
 * @param {number} id its site
 * @returns {T} `value`, untouched
 */
const track = (value, id) => {
	sites[id].allocated++;
	registry.register(/** @type {object} */ (value), id);
	return value;
};

/**
 * A finalization callback is queued, not run, by a collection — so a bare
 * `gc()` reads zero every time.
 * @param {number=} rounds how many collect-and-yield passes
 * @returns {Promise<void>} resolves once the queue has drained
 */
const settle = async (rounds = 4) => {
	/** @type {() => void} */
	let collect;
	if (typeof globalThis.gc === "function") {
		collect = globalThis.gc;
	} else {
		// Turning the flag on late still lets a fresh context hand out `gc`.
		require("v8").setFlagsFromString("--expose-gc");
		collect = require("vm").runInNewContext("gc");
	}
	for (let round = 0; round < rounds; round++) {
		collect();
		await new Promise((resolve) => {
			setTimeout(resolve, 0);
		});
	}
};

/**
 * @returns {{ sites: Site[], allocated: number, finalized: number, survived: number }} what ran and what is still alive
 */
const report = () => {
	let allocated = 0;
	let finalized = 0;
	for (const site of sites) {
		allocated += site.allocated;
		finalized += site.finalized;
	}
	return {
		sites: sites.filter((site) => site.allocated > 0),
		allocated,
		finalized,
		survived: allocated - finalized
	};
};

/**
 * @returns {number[]} allocations per site so far, to tell a run's apart from the load's
 */
const checkpoint = () => sites.map((site) => site.allocated);

/**
 * @typedef {object} Violation
 * @property {Site} site where the surviving objects were allocated
 * @property {"leak" | "borrow" | "move"} rule the contract they break
 * @property {number} survived how many are still alive
 */

/**
 * Contracts over sites allocated only after `baseline`: once a run is over, an
 * unmarked survivor leaked and a `@borrow` one was kept by its borrower; once the
 * owner is disposed, a `@move` survivor was never released.
 * @param {number[]} baseline `checkpoint()` taken before the run
 * @param {"run" | "dispose"} stage which point of the owner's life this is
 * @returns {Violation[]} every site that breaks its contract
 */
const violations = (baseline, stage) => {
	/** @type {Violation[]} */
	const found = [];
	for (const [id, site] of sites.entries()) {
		// The module itself keeps what it made while loading.
		if (baseline[id] > 0) continue;
		const survived = site.allocated - site.finalized;
		if (survived === 0) continue;
		/** @type {Violation["rule"] | null} */
		let rule = null;
		if (stage === "run") {
			if (site.declared === null) rule = "leak";
			else if (site.declared === "borrow") rule = "borrow";
		} else if (site.declared === "move") {
			rule = "move";
		}
		if (rule !== null) found.push({ site, rule, survived });
	}
	return found;
};

/**
 * @param {number=} limit how many sites to list
 * @returns {string} the survival table, worst first
 */
const format = (limit = 25) => {
	const summary = report();
	const rows = summary.sites
		.map((site) => ({ ...site, survived: site.allocated - site.finalized }))
		.sort((a, b) => b.survived - a.survived || b.allocated - a.allocated);
	const lines = [
		`allocated ${summary.allocated}  finalized ${summary.finalized}  survived ${summary.survived}`,
		"",
		"survived  alloc  site",
		"--------  -----  ----"
	];
	for (const row of rows.slice(0, limit)) {
		const where = `${row.file}:${row.line}:${row.column}`;
		const what = row.declared ? `${row.kind} @${row.declared}` : row.kind;
		lines.push(
			`${String(row.survived).padStart(8)}  ${String(row.allocated).padStart(5)}  ${where} ${what}`
		);
	}
	if (rows.length > limit) lines.push(`… ${rows.length - limit} more sites`);
	return lines.join("\n");
};

module.exports = {
	checkpoint,
	defineSite,
	format,
	report,
	settle,
	sites,
	track,
	violations
};
