/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { INVARIANT_BUDGET, syntaxTreeText } = require("../fixture");
const { thrownText } = require("./relations");

/** @import { KeptTree } from "../../../lib/util/SourceProcessor.js" */
/** @import { SyntaxEnums } from "../fixture.js" */
/** @import { Report } from "./relations.js" */

/**
 * The part of a visitor's path a run is recorded by.
 * @typedef {{ type: () => number, start: () => number, end: () => number, ordinal: () => number, stop: () => void }} LifecyclePath
 */

/**
 * @typedef {{ enter: (path: LifecyclePath) => void, exit: (path: LifecyclePath) => void }} LifecycleVisitor
 */

/**
 * How a run is asked for: a walk alone, or a print in a mode.
 * @typedef {{ mode?: "beautify" | "minify", tree?: boolean, renderEmbeddedSource?: (source: string) => string }} LifecycleOptions
 */

/**
 * One syntax's processor, read the same way in every language.
 * @typedef {object} LifecycleProcessor
 * @property {(types: number[], visitor: LifecycleVisitor) => void} use registers a visitor
 * @property {(input: string | KeptTree, options: LifecycleOptions) => { code?: string, tree?: KeptTree } | undefined} process runs it
 */

/**
 * A syntax's direct parse, whose tree is taken out and lent back to be read.
 * @typedef {object} DirectParse
 * @property {SyntaxEnums} enums the parser's enums, `A` among them
 * @property {(input: string) => number} parse parses it, answering its root
 * @property {() => KeptTree | null} take takes the last parse's tree out
 * @property {(tree: KeptTree) => void} read lends a taken tree back
 * @property {boolean=} always true where a take with no parse to hand out answers an empty tree, not null
 */

/**
 * @typedef {object} LifecycleSyntax
 * @property {DirectParse=} direct its direct parse, where a taken tree can be lent back
 * @property {() => LifecycleProcessor} create a fresh processor
 * @property {string} language how its errors name it
 * @property {((input: string) => void)[]} refused the direct entries a run refuses
 * @property {Record<string, number | string>} types the syntax's node types by name
 * @property {string} probe a source another run reads between and inside the runs held to the relation
 * @property {boolean=} nests false where a visitor's run on another source is refused
 */

/**
 * What one run did: each node it entered and left, then what it printed.
 * @typedef {{ seen: string[], code: string | undefined }} Trace
 */

const PLANTED = new Error("planted by the lifecycle relation");

/**
 * @param {Trace} a a run
 * @param {Trace} b another
 * @returns {string} where they part, empty where they are alike
 */
const parting = (a, b) => {
	const length = Math.max(a.seen.length, b.seen.length);
	for (let i = 0; i < length; i++) {
		if (a.seen[i] !== b.seen[i]) return `${a.seen[i]}, then ${b.seen[i]}`;
	}
	return a.code === b.code ? "" : `${a.code}\n    then ${b.code}`;
};

/**
 * @param {() => void} call a call that has to be refused
 * @returns {string} what it threw, empty where it was let through
 */
const refusal = (call) => {
	try {
		call();
	} catch (err) {
		return thrownText(err) || "an empty message";
	}
	return "";
};

/**
 * Whether a run leaves nothing behind and minds nothing around it, for a walk
 * and a print: a visitor that throws or stops, a run a visitor starts, a direct
 * parse one tries, and a tree kept past another run.
 * @param {LifecycleSyntax} syntax the syntax
 * @param {string} source the source
 * @returns {Report[]} what a run changed for another
 */
const lifecycleRelation = (
	{ create, direct, language, refused, types, probe, nests = true },
	source
) => {
	/** @type {Report[]} */
	const reports = [];
	/** @type {number[]} */
	const every = Object.values(types).filter((type) => typeof type === "number");
	/**
	 * @param {string | KeptTree} input what to run over
	 * @param {LifecycleOptions} options the run
	 * @param {((path: LifecyclePath, entered: number) => void)=} act what a visitor does as it enters a node
	 * @param {{ processor: LifecycleProcessor, trace: Trace }=} on a processor to run on again, with where it records
	 * @returns {{ processor: LifecycleProcessor, trace: Trace }} the processor and what the run did
	 */
	const run = (input, options, act, on) => {
		/** @type {{ processor: LifecycleProcessor, trace: Trace, act?: typeof act, entered: number }} */
		const state =
			/** @type {{ processor: LifecycleProcessor, trace: Trace, act?: typeof act, entered: number }} */ (
				on || {
					processor: create(),
					trace: { seen: [], code: undefined },
					entered: 0
				}
			);
		if (on === undefined) {
			state.processor.use(every, {
				enter: (path) => {
					state.trace.seen.push(
						`${path.type()}#${path.ordinal()}@${path.start()}`
					);
					if (state.act !== undefined) state.act(path, state.entered++);
				},
				exit: (path) => {
					// A streamed node's end is known only here.
					state.trace.seen.push(
						`/${path.type()}#${path.ordinal()}@${path.start()}-${path.end()}`
					);
				}
			});
		}
		state.act = act;
		state.entered = 0;
		state.trace = { seen: [], code: undefined };
		const result = state.processor.process(input, options);
		if (result !== undefined) state.trace.code = result.code;
		return state;
	};

	for (const options of /** @type {LifecycleOptions[]} */ ([
		{},
		{ mode: "minify" }
	])) {
		const how = options.mode || "walk";
		/**
		 * @param {string} what what broke
		 * @param {string} detail how
		 * @returns {void}
		 */
		const report = (what, detail) => {
			reports.push({
				relation: "lifecycle",
				what: `${what} (${how})`,
				repro: `    ${detail}`
			});
		};
		/** @type {Trace} */
		let alone;
		try {
			alone = run(source, options).trace;
		} catch (err) {
			if (!(err instanceof SyntaxError)) throw err;
			// A refused source has nothing to visit, but must not reach the next run.
			const before = run(probe, options).trace;
			refusal(() => run(source, options));
			const left = parting(before, run(probe, options).trace);
			if (left !== "") report("a refused source changes the next run", left);
			continue;
		}
		const entered = alone.seen.filter((line) => line[0] !== "/").length;
		let counted = 0;
		/** @type {LifecycleVisitor} */
		const counter = {
			enter: () => {
				counted++;
			},
			exit: () => {
				counted++;
			}
		};
		const twice = create();
		twice.use(every, counter);
		twice.use(every, counter);
		twice.process(source, options);
		if (counted !== 2 * alone.seen.length) {
			report("two visitors do not each see every node", String(counted));
		}
		if (options.mode !== undefined) {
			const { code } = /** @type {{ code: string }} */ (
				create().process(source, options)
			);
			if (code !== alone.code) {
				report(
					"a visitor that only reads changes",
					`${code}\n    to ${alone.code}`
				);
			}
		}
		const between = run(probe, options).trace;
		const places = new Set(entered === 0 ? [] : [0, entered >> 1, entered - 1]);
		for (const place of places) {
			const threw = refusal(() =>
				run(source, options, (path, count) => {
					if (count === place) throw PLANTED;
				})
			);
			if (threw !== thrownText(PLANTED)) {
				report(`a visitor's error at node ${place} does not pass`, threw);
			}
			const after = parting(between, run(probe, options).trace);
			if (after !== "") {
				report(
					`a visitor's error at node ${place} changes the next run`,
					after
				);
			}

			/** @type {Trace | undefined} */
			let inner;
			/** @type {string[]} */
			let refusals = [];
			const outer = run(source, options, (path, count) => {
				if (count !== place) return;
				if (nests) {
					inner = run(probe, options).trace;
					run(probe, options.mode ? {} : { mode: "minify" });
				} else if (
					!/already running/.test(refusal(() => run(probe, options)))
				) {
					report(`a run inside one at node ${place} is not refused`, "");
				}
				refusals = refused.map((call) => refusal(() => call(probe)));
			}).trace;
			const moved = parting(alone, outer);
			if (moved !== "") {
				report(`a run inside it at node ${place} changes the outer`, moved);
			}
			const own = inner === undefined ? "" : parting(between, inner);
			if (own !== "") report(`a run inside one at node ${place} differs`, own);
			for (const [index, message] of refusals.entries()) {
				if (!message.includes(`${language} syntax: `)) {
					report(
						`direct entry ${index} at node ${place} is not refused`,
						message
					);
				}
			}
		}

		if (entered > 0) {
			const stopped = run(source, options, (path, count) => {
				if (count === entered >> 1) path.stop();
			});
			// Not what it prints: `stop()` stops the plugins that compress it too.
			const { seen } = stopped.trace;
			const kept = parting(
				{ seen: alone.seen.slice(0, seen.length), code: undefined },
				{ seen, code: undefined }
			);
			if (kept !== "") report("a stopped run differs before it stopped", kept);
			const again = parting(
				alone,
				run(source, options, undefined, stopped).trace
			);
			if (again !== "") report("a stopped run changes the next", again);
		}

		if (options.mode !== undefined && nests) {
			/**
			 * @param {boolean} nested whether the renderer starts a print of its own
			 * @returns {string | undefined} the outer print
			 */
			const rendered = (nested) =>
				run(source, {
					...options,
					renderEmbeddedSource: (body) => {
						if (nested) run(probe, options);
						return body;
					}
				}).trace.code;
			const plain = rendered(false);
			const nested = rendered(true);
			if (plain !== nested) {
				report(
					"a print a renderer starts changes the outer",
					`${plain}\n    then ${nested}`
				);
			}
		}

		const { tree } = /** @type {{ tree: KeptTree }} */ (
			create().process(source, { ...options, tree: true })
		);
		// Walked first, as it holds what a print reads and a walk leaves out.
		const before = run(tree, {}, (path, count) => {
			if (count !== entered >> 1) return;
			for (const [what, call] of /** @type {[string, () => void][]} */ ([
				["released", () => tree.release()],
				["run again", () => create().process(tree, {})]
			])) {
				if (refusal(call) === "") {
					report(`a tree is ${what} inside its run`, "");
				}
			}
		}).trace;
		run(probe, options);
		const after = run(tree, options).trace;
		const kept =
			options.mode === undefined
				? parting(before, after)
				: parting(
						{ seen: [], code: alone.code },
						{ seen: [], code: after.code }
					);
		if (kept !== "") report("a kept tree differs after another run", kept);
		tree.release();
		if (refusal(() => run(tree, options)) === "") {
			report("a released tree is read", "");
		}
	}
	// A tree's text indents by depth, so a large deep one passes the longest string.
	if (direct !== undefined && source.length <= INVARIANT_BUDGET) {
		const { enums, parse, take, read, always = false } = direct;
		/**
		 * @param {string} what what broke
		 * @param {string} detail how
		 * @returns {void}
		 */
		const report = (what, detail) => {
			reports.push({
				relation: "lifecycle",
				what: `${what} (taken)`,
				repro: `    ${detail}`
			});
		};
		/**
		 * @param {string} input what to parse
		 * @returns {{ tree: KeptTree, same: (when: string) => void }} its tree, and a check that it still reads alike
		 */
		const taken = (input) => {
			const root = parse(input);
			const text = syntaxTreeText(enums, [root]);
			const tree = /** @type {KeptTree} */ (take());
			if (!always && take() !== null) report("a tree is taken twice", input);
			return {
				tree,
				same: (when) => {
					read(tree);
					const now = syntaxTreeText(enums, [root]);
					if (now !== text) report(`a taken tree differs ${when}`, now);
				}
			};
		};
		const first = taken(source);
		const second = taken(probe);
		second.same("after another parse");
		// This run gives the lent tree back before it writes the shared one.
		run(source, { mode: "minify" }, (path, count) => {
			if (count !== 0) return;
			for (const call of [take, () => read(first.tree)]) {
				if (!refusal(call).includes(`${language} syntax: `)) {
					report("a run lets a tree be taken or lent", "");
				}
			}
		});
		// A run writes over the tree of the parse before it, which is then gone.
		parse(probe);
		run(probe, {});
		if (!always && take() !== null) report("a run's tree is taken", "");
		first.same("after a run");
		second.same("after another was lent");
		first.same("lent again");
		first.tree.release();
		second.same("after another was released");
		second.tree.release();
		second.tree.release();
		if (refusal(() => read(first.tree)) === "") {
			report("a released tree is lent", "");
		}
		// The next takes refill from what the released trees left.
		const third = taken(source);
		third.same("in a released tree's place");
		third.tree.release();
	}
	return reports;
};

module.exports = { lifecycleRelation };
