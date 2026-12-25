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
 * @typedef {{ type: () => number, start: () => number, end: () => number, ordinal: () => number, skipChildren: () => void, stop: () => void }} LifecyclePath
 */

/**
 * @typedef {{ enter: (path: LifecyclePath) => void, exit: (path: LifecyclePath) => void }} LifecycleVisitor
 */

/**
 * How a run is asked for: a walk alone, or a print in a mode.
 * @typedef {{ mode?: "beautify" | "minify", tree?: boolean, renderEmbeddedSource?: (source: string) => string, transforms?: { comments: (text: string) => boolean } }} LifecycleOptions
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
 * @property {(input: string, options?: { parseError: () => void }) => number} parse parses it, answering its root and calling `parseError` for each error it reports
 * @property {() => KeptTree | null} take takes the last parse's tree out
 * @property {(tree: KeptTree) => void} read lends a taken tree back
 * @property {boolean=} always true where a take with no parse to hand out answers an empty tree, not null
 */

/**
 * @typedef {object} LifecycleSyntax
 * @property {DirectParse=} direct its direct parse, where a taken tree can be lent back
 * @property {() => LifecycleProcessor} create a fresh processor
 * @property {(() => LifecycleProcessor)=} plain the same without a plugin, where `create` applies one
 * @property {string} language how its errors name it
 * @property {((input: string) => void)[]} refused the direct entries a run refuses
 * @property {Record<string, number | string>} types the syntax's node types by name
 * @property {string} probe a source another run reads between and inside the runs held to the relation
 * @property {((input: string) => void)[]=} inside runs in other modes started inside the runs held to the relation
 * @property {boolean=} nests false where a visitor's run on another source is refused
 */

/**
 * What one run did: each node it entered and left, `STEP` numbers a step, then
 * what it printed.
 * @typedef {{ seen: number[], code: string | undefined }} Trace
 */

// A step's type, ordinal, start and end. Numbers rather than text: a run over
// a large source takes hundreds of thousands of steps.
const STEP = 4;
// Stands for the end where a step enters its node.
const ENTERED = -1;

/**
 * @param {number[]} seen the steps so far, which gain one
 * @param {LifecyclePath} path the path entering a node
 * @returns {void}
 */
const logEnter = (seen, path) => {
	seen.push(path.type(), path.ordinal(), path.start(), ENTERED);
};

/**
 * @param {number[]} seen the steps so far, which gain one
 * @param {LifecyclePath} path the path leaving a node, a streamed one's end known only here
 * @returns {void}
 */
const logExit = (seen, path) => {
	seen.push(path.type(), path.ordinal(), path.start(), path.end());
};

/**
 * @param {number[]} seen the steps of a run
 * @param {number} at where a step starts
 * @returns {string} it as text, `/` leading one that leaves its node
 */
const stepText = (seen, at) => {
	if (at < 0 || at >= seen.length) return "undefined";
	const [type, ordinal, start, end] = seen.slice(at, at + STEP);
	return end === ENTERED
		? `${type}#${ordinal}@${start}`
		: `/${type}#${ordinal}@${start}-${end}`;
};

const PLANTED = new Error("planted by the lifecycle relation");

/**
 * @param {Trace} a a run
 * @param {Trace} b another
 * @returns {string} where they part, empty where they are alike
 */
const parting = (a, b) => {
	const length = Math.max(a.seen.length, b.seen.length);
	for (let i = 0; i < length; i++) {
		if (a.seen[i] !== b.seen[i]) {
			const at = i - (i % STEP);
			return `${stepText(a.seen, at)}, then ${stepText(b.seen, at)}`;
		}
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
	{
		create,
		direct,
		inside = [],
		language,
		refused,
		types,
		probe,
		nests = true,
		plain
	},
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
	 * @param {() => LifecycleProcessor=} make what builds the processor where none is given
	 * @returns {{ processor: LifecycleProcessor, trace: Trace }} the processor and what the run did
	 */
	const run = (input, options, act, on, make = create) => {
		/** @type {{ processor: LifecycleProcessor, trace: Trace, act?: typeof act, entered: number }} */
		const state =
			/** @type {{ processor: LifecycleProcessor, trace: Trace, act?: typeof act, entered: number }} */ (
				on || {
					processor: make(),
					trace: { seen: [], code: undefined },
					entered: 0
				}
			);
		if (on === undefined) {
			state.processor.use(every, {
				enter: (path) => {
					logEnter(state.trace.seen, path);
					if (state.act !== undefined) state.act(path, state.entered++);
				},
				exit: (path) => {
					logExit(state.trace.seen, path);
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
		let entered = 0;
		// Where the step entering each node still open starts.
		/** @type {number[]} */
		const open = [];
		for (let at = 0; at < alone.seen.length; at += STEP) {
			if (alone.seen[at + 3] === ENTERED) {
				entered++;
				open.push(at);
				continue;
			}
			// An id a streamed walk reuses must not hand on its ordinal.
			let i = open.length - 1;
			while (
				i >= 0 &&
				(alone.seen[open[i]] !== alone.seen[at] ||
					alone.seen[open[i] + 1] !== alone.seen[at + 1])
			) {
				i--;
			}
			if (i !== -1) {
				open.length = i;
			} else if (options.mode === undefined) {
				// A print of markup as its source has it enters none of it.
				report(
					"a node is left as another than entered",
					stepText(alone.seen, at)
				);
			}
		}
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
		if (counted !== (2 * alone.seen.length) / STEP) {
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
					for (const other of inside) other(probe);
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

		// Under a plugin each visitor's `stop()` is its own; `plain` reaches the walk's.
		for (const make of entered === 0
			? []
			: plain === undefined
				? [create]
				: [create, plain]) {
			const whole =
				make === create
					? alone
					: run(source, options, undefined, undefined, make).trace;
			let calls = 0;
			const stopped = run(
				source,
				options,
				(path, count) => {
					// Counts on after the stop, where no visitor may run.
					calls = count;
					if (count === entered >> 1) path.stop();
				},
				undefined,
				make
			);
			// Not what it prints: `stop()` stops the plugins that compress it too.
			const { seen } = stopped.trace;
			if (calls !== entered >> 1 || seen[seen.length - 1] !== ENTERED) {
				report("a stopped run goes on", stepText(seen, seen.length - STEP));
			}
			const kept = parting(
				{ seen: whole.seen.slice(0, seen.length), code: undefined },
				{ seen, code: undefined }
			);
			if (kept !== "") report("a stopped run differs before it stopped", kept);
			const again = parting(
				whole,
				run(source, options, undefined, stopped).trace
			);
			if (again !== "") report("a stopped run changes the next", again);
		}

		if (entered > 0 && nests) {
			for (const halt of /** @type {("skipChildren" | "stop")[]} */ ([
				"skipChildren",
				"stop"
			])) {
				/** @type {number[]} */
				let seen = [];
				/** @type {number[]} */
				let inner = [];
				let halts = true;
				let haltedAt = 0;
				let throws = false;
				const processor = create();
				processor.use(every, {
					enter: (path) => {
						logEnter(seen, path);
						if (!halts || seen.length / STEP <= entered >> 1) return;
						halts = false;
						haltedAt = seen.length;
						path[halt]();
						const outer = seen;
						seen = [];
						processor.process(probe, options);
						inner = seen;
						seen = outer;
						if (throws) throw PLANTED;
					},
					exit: (path) => {
						logExit(seen, path);
					}
				});
				processor.process(source, options);
				if (halt === "stop" && seen.length !== haltedAt) {
					report(
						"a stopped run goes on after one inside it",
						stepText(seen, haltedAt)
					);
				}
				/** @type {[string, number[]][]} */
				const runs = [[`inside its own run after ${halt}()`, inner]];
				seen = [];
				processor.process(probe, options);
				runs.push([`after a run held by ${halt}()`, seen]);
				seen = [];
				halts = true;
				throws = true;
				refusal(() => processor.process(source, options));
				seen = [];
				processor.process(probe, options);
				runs.push([`after a run that threw under ${halt}()`, seen]);
				for (const [when, one] of runs) {
					const moved = parting(
						{ seen: between.seen, code: undefined },
						{ seen: one, code: undefined }
					);
					if (moved !== "") {
						report(`a processor's next run differs ${when}`, moved);
					}
				}
			}
		}

		if (options.mode !== undefined && nests) {
			/**
			 * @param {LifecyclePath} path a node's path, whose children the visitors skip
			 * @returns {void}
			 */
			const skip = (path) => path.skipChildren();
			/**
			 * @param {boolean} nested whether the renderer starts a print of its own
			 * @param {boolean} skips whether visitors are held back as it is called
			 * @returns {string | undefined} the outer print
			 */
			const rendered = (nested, skips) =>
				run(
					source,
					{
						...options,
						renderEmbeddedSource: (body) => {
							if (nested) run(probe, options);
							return body;
						}
					},
					skips ? skip : undefined
				).trace.code;
			for (const thrower of ["visitor", "renderer", "skipping renderer"]) {
				refusal(() =>
					run(
						source,
						{
							...options,
							renderEmbeddedSource: () => {
								if (thrower !== "visitor") throw PLANTED;
								return "";
							}
						},
						(path, count) => {
							if (thrower === "skipping renderer") skip(path);
							if (thrower === "visitor" && count === entered >> 1) {
								throw PLANTED;
							}
						}
					)
				);
				const next = parting(between, run(probe, options).trace);
				if (next !== "") {
					report(
						`a ${thrower}'s error beside a renderer changes the next`,
						next
					);
				}
			}
			// On the one processor, whose visitors a skipped node holds back.
			let skips = true;
			/** @type {number[]} */
			let seen = [];
			const shared = create();
			shared.use(every, {
				enter: (path) => {
					logEnter(seen, path);
					if (skips && seen.length > STEP) path.skipChildren();
				},
				exit: (path) => {
					logExit(seen, path);
				}
			});
			/**
			 * @param {string} when when it runs
			 * @returns {void}
			 */
			const runShared = (when) => {
				skips = false;
				seen = [];
				shared.process(probe, options);
				skips = true;
				const moved = parting(
					{ seen: between.seen, code: undefined },
					{ seen, code: undefined }
				);
				if (moved !== "") {
					report(`a processor's next run differs ${when}`, moved);
				}
			};
			seen = [];
			shared.process(source, {
				...options,
				renderEmbeddedSource: (body) => {
					runShared("inside a renderer called under a skip");
					return body;
				}
			});
			const throws = () => {
				throw PLANTED;
			};
			// What reads comments runs as a streamed block is read, under the skip.
			for (const [what, hooks] of /** @type {[string, LifecycleOptions][]} */ ([
				["renderer", { renderEmbeddedSource: throws }],
				["comment filter", { transforms: { comments: throws } }]
			])) {
				seen = [];
				refusal(() => shared.process(source, { ...options, ...hooks }));
				runShared(`after a ${what} that threw under a skip`);
			}
			for (const held of [false, true]) {
				const plain = rendered(false, held);
				const nested = rendered(true, held);
				if (plain !== nested) {
					report(
						`a print a renderer starts changes the outer${held ? ", its visitors held back" : ""}`,
						`${plain}\n    then ${nested}`
					);
				}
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
		const probed = syntaxTreeText(enums, [parse(probe)]);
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
		const held = taken(probe);
		let errors = 0;
		parse(source, {
			parseError: () => {
				if (errors++ > 0) return;
				for (const call of [
					take,
					() => {
						parse(probe);
						take();
					},
					() => run(probe, {}),
					() => read(held.tree)
				]) {
					if (!refusal(call).endsWith("call it once the parse returns")) {
						report("a parse reporting an error lets its tree be reached", "");
					}
				}
			}
		});
		if (errors > 0) {
			let seen = 0;
			const threw = refusal(() =>
				parse(source, {
					parseError: () => {
						if (++seen === errors) throw PLANTED;
					}
				})
			);
			if (threw !== thrownText(PLANTED)) {
				report("an error callback's error does not pass", threw);
			}
			const next = taken(probe);
			held.same("after a parse that threw");
			next.same("parsed after one that threw");
			const text = syntaxTreeText(enums, [parse(probe)]);
			if (text !== probed) report("a parse that threw changes the next", text);
			next.tree.release();
		}
		held.tree.release();
		// The next takes refill from what the released trees left.
		const third = taken(source);
		third.same("in a released tree's place");
		third.tree.release();
	}
	return reports;
};

module.exports = { lifecycleRelation };
