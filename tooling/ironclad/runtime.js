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
 * @property {string | null} lifetime lifetime written on it (`'static`), when there is one
 * @property {number} allocated times it ran
 * @property {number} finalized times the collector reclaimed what it produced
 * @property {number} mutated objects written to while lent as `@borrow`
 */

/**
 * @typedef {object} SiteDescriptor
 * @property {string} file file the allocation is written in
 * @property {number} line 1-based line
 * @property {number} column 1-based column
 * @property {string} kind the expression that allocates
 * @property {string | null} declared marker written on it
 * @property {string | null} lifetime lifetime written on it
 */

/**
 * `FinalizationRegistry` is declared in an ES2021 lib this repository's
 * `tsconfig` does not include, so it is read off the global.
 * @typedef {object} Registry
 * @property {(target: object, held: number) => void} register
 */

/** @typedef {"leak" | "kept borrow" | "mutated borrow" | "kept mutable borrow" | "unreleased move" | "freed static"} Rule */

/**
 * @typedef {object} Violation
 * @property {Site} site where the offending objects were allocated
 * @property {Rule} rule the Rust rule they break
 * @property {number} objects how many break it
 */

/**
 * @typedef {object} Owner
 * @property {() => unknown} run does the work being audited
 * @property {(() => void)=} dispose releases what `run` handed to the owner
 */

/**
 * @typedef {object} AuditResult
 * @property {number[]} baseline `checkpoint()` before the run
 * @property {number[]} afterRun `alive()` once the run settled
 * @property {number[] | null} afterDispose `alive()` once the owner was disposed, if it was
 * @property {Violation[]} violations everything that broke a rule, at either stage
 */

const STATIC_LIFETIME = "'static";
// Kinds a `Proxy` can stand in for without breaking internal slots (`Map`, …).
const PROXY_SAFE_KINDS = new Set(["ObjectExpression", "ArrayExpression"]);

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

/** @type {WeakSet<object>} */
const mutatedObjects = new WeakSet();
/** @type {ProxyHandler<object>[]} */
const lendHandlers = [];

/**
 * @param {SiteDescriptor} descriptor where and what
 * @returns {number} the id the instrumented code passes back
 */
const defineSite = (descriptor) => {
	sites.push({
		file: descriptor.file,
		line: descriptor.line,
		column: descriptor.column,
		kind: descriptor.kind,
		declared: descriptor.declared,
		lifetime: descriptor.lifetime,
		allocated: 0,
		finalized: 0,
		mutated: 0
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
 * @param {number} id site whose objects the handler guards
 * @returns {ProxyHandler<object>} counts each object written to once
 */
const createLendHandler = (id) => {
	/**
	 * @param {object} target the lent object
	 */
	const record = (target) => {
		if (mutatedObjects.has(target)) return;
		mutatedObjects.add(target);
		sites[id].mutated++;
	};
	return {
		defineProperty(target, key, descriptor) {
			record(target);
			return Reflect.defineProperty(target, key, descriptor);
		},
		deleteProperty(target, key) {
			record(target);
			return Reflect.deleteProperty(target, key);
		},
		setPrototypeOf(target, prototype) {
			record(target);
			return Reflect.setPrototypeOf(target, prototype);
		}
	};
};

/**
 * `track` for a `@borrow` site: a shared borrow may not be written to, so the
 * literal is handed out behind a `Proxy` that counts writes. Only the proxy ever
 * escapes, so identity stays consistent.
 * @template T
 * @param {T} value the freshly allocated object
 * @param {number} id its site
 * @returns {T} a write-recording stand-in for `value`
 */
const lend = (value, id) => {
	if (!PROXY_SAFE_KINDS.has(sites[id].kind)) return track(value, id);
	let handler = lendHandlers[id];
	if (handler === undefined) {
		handler = createLendHandler(id);
		lendHandlers[id] = handler;
	}
	return track(
		/** @type {T} */ (new Proxy(/** @type {object} */ (value), handler)),
		id
	);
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
 * @returns {number[]} allocations per site so far, to tell a run's apart from the load's
 */
const checkpoint = () => sites.map((site) => site.allocated);

/**
 * @returns {number[]} objects per site the collector has not reclaimed yet
 */
const alive = () => sites.map((site) => site.allocated - site.finalized);

/**
 * Rust's rules over sites allocated only after `baseline`. Right after the run
 * a borrow must be gone, and a shared one untouched; at the end — after the
 * owner's dispose, when it has one — nothing unmarked may survive, `'static`
 * must, and a moved value must have been released.
 * @param {number[]} baseline `checkpoint()` taken before the run
 * @param {"run" | "end" | "disposed"} stage right after the run, at the end with no dispose, or after dispose
 * @returns {Violation[]} every site that breaks a rule
 */
const violations = (baseline, stage) => {
	/** @type {Violation[]} */
	const found = [];
	/**
	 * @param {Site} site offending site
	 * @param {Rule} rule broken rule
	 * @param {number} objects how many
	 */
	const report = (site, rule, objects) => {
		if (objects > 0) found.push({ site, rule, objects });
	};
	for (const [id, site] of sites.entries()) {
		// The module itself keeps what it made while loading.
		if (baseline[id] > 0 || site.allocated === 0) continue;
		const survived = site.allocated - site.finalized;
		const isStatic = site.lifetime === STATIC_LIFETIME;
		if (stage === "run") {
			if (site.declared === "borrow") {
				report(site, "mutated borrow", site.mutated);
				if (!isStatic) report(site, "kept borrow", survived);
			} else if (site.declared === "borrowMut" && !isStatic) {
				report(site, "kept mutable borrow", survived);
			}
			continue;
		}
		if (isStatic) {
			report(site, "freed static", site.finalized);
		} else if (site.declared === null) {
			report(site, "leak", survived);
		} else if (site.declared === "move" && stage === "disposed") {
			report(site, "unreleased move", survived);
		}
	}
	return found;
};

/**
 * Runs `owner` and judges what it allocated: `run`, collect, the borrow rules,
 * then `dispose` when there is one, collect, and the end-of-life rules.
 * @param {Owner} owner what to audit
 * @returns {Promise<AuditResult>} counts at each stage and the violations
 */
const audit = async (owner) => {
	const baseline = checkpoint();
	try {
		await owner.run();
	} catch (err) {
		if (owner.dispose) owner.dispose();
		throw err;
	}
	await settle();
	const afterRun = alive();
	const found = violations(baseline, "run");
	/** @type {number[] | null} */
	let afterDispose = null;
	if (owner.dispose) {
		owner.dispose();
		await settle();
		afterDispose = alive();
		found.push(...violations(baseline, "disposed"));
	} else {
		found.push(...violations(baseline, "end"));
	}
	return { baseline, afterRun, afterDispose, violations: found };
};

/**
 * @param {AuditResult & { file: string | null }} result what to print; `file` limits it to one file
 * @returns {string} the broken rules with their counts, then a row per site
 */
const formatAudit = (result) => {
	const ids = [];
	for (const [id, site] of sites.entries()) {
		if (result.file !== null && site.file !== result.file) continue;
		if (site.allocated === 0 || result.baseline[id] > 0) continue;
		ids.push(id);
	}
	ids.sort(
		(a, b) =>
			sites[a].file.localeCompare(sites[b].file) ||
			sites[a].line - sites[b].line ||
			sites[a].column - sites[b].column
	);
	const shown = new Set(ids);
	/** @type {Map<Rule, { objects: number, sites: number }>} */
	const totals = new Map();
	/** @type {Map<number, Rule[]>} */
	const rulesById = new Map();
	for (const violation of result.violations) {
		const id = sites.indexOf(violation.site);
		if (!shown.has(id)) continue;
		const total = totals.get(violation.rule) || { objects: 0, sites: 0 };
		total.objects += violation.objects;
		total.sites++;
		totals.set(violation.rule, total);
		const rules = rulesById.get(id) || [];
		rules.push(violation.rule);
		rulesById.set(id, rules);
	}
	/** @type {string[]} */
	const lines = [];
	if (totals.size === 0) lines.push("no violations");
	for (const [rule, total] of totals) {
		const objects = `${total.objects} ${total.objects === 1 ? "object" : "objects"}`;
		const where = `${total.sites} ${total.sites === 1 ? "site" : "sites"}`;
		lines.push(`${rule}: ${objects} at ${where}`);
	}
	const header = [
		"site",
		"kind",
		"marker",
		"allocated",
		"mutated",
		"alive after run",
		"alive after dispose",
		"verdict"
	];
	const rows = ids.map((id) => {
		const site = sites[id];
		const left =
			result.afterDispose === null
				? result.afterRun[id]
				: result.afterDispose[id];
		const marker = [site.declared && `@${site.declared}`, site.lifetime]
			.filter(Boolean)
			.join(" ");
		const rules = rulesById.get(id);
		return [
			`${result.file === null ? `${site.file}:` : ""}${site.line}:${site.column}`,
			site.kind,
			marker || "-",
			String(site.allocated),
			site.declared === "borrow" ? String(site.mutated) : "-",
			String(result.afterRun[id]),
			result.afterDispose === null ? "-" : String(result.afterDispose[id]),
			rules ? rules.join(", ") : left === 0 ? "freed" : "alive"
		];
	});
	const widths = header.map((title, column) =>
		Math.max(title.length, ...rows.map((row) => row[column].length))
	);
	lines.push("");
	for (const row of [header, ...rows]) {
		lines.push(
			row
				.map((cell, column) => cell.padEnd(widths[column]))
				.join("  ")
				.trimEnd()
		);
	}
	return lines.join("\n");
};

module.exports = {
	STATIC_LIFETIME,
	alive,
	audit,
	checkpoint,
	defineSite,
	formatAudit,
	lend,
	settle,
	sites,
	track,
	violations
};
