/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// The relations every syntax's parser and printer are held to with no other
// tool to compare against: idempotence, spans, slices, purity, numbering, cut
// inputs, notices, meaning and scaling. The unit tests and the comparison
// sweeps read them here.

const { createHash } = require("crypto");
const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");

/**
 * @template T
 * @param {T} error what a tool threw, which can be any value
 * @returns {string} the first line of what it says
 */
const thrownText = (error) => {
	const said =
		error && /** @type {T & Error} */ (error).message
			? /** @type {T & Error} */ (error).message
			: error;
	return String(said).split("\n", 1)[0];
};

/**
 * A finding: which relation broke, what it did, and the smallest input found
 * that shows it; `again` names the pass a relation ran over the whole output
 * and what it printed, where that pass is no plain reprint.
 * @typedef {{ relation: string, what: string, repro: string, again?: { pass: string, text: string } }} Report
 */

/**
 * @param {number} delta a byte difference
 * @returns {string} it signed
 */
const signed = (delta) => `${delta > 0 ? "+" : ""}${delta} B`;

/**
 * @param {string} text any text
 * @param {number} limit how much of it to keep
 * @returns {string} it on one line, cut to the limit
 */
const oneLine = (text, limit) => {
	let shown = "";
	for (const character of text) {
		const code = /** @type {number} */ (character.codePointAt(0));
		// Tab, LF, FF and CR are left to the whitespace collapse below; every
		// other control character is shown, since holding one is some findings.
		shown +=
			code > 0x1f ||
			code === 0x9 ||
			code === 0xa ||
			code === 0xc ||
			code === 0xd
				? character
				: `\\x${code.toString(16).padStart(2, "0")}`;
	}
	const flat = shown.replace(/\s+/g, " ").trim();
	return flat.length > limit ? `${flat.slice(0, limit - 1)}…` : flat;
};

/**
 * @param {string} before one text
 * @param {string} after another
 * @returns {number} the first index they differ at
 */
const firstDifference = (before, after) => {
	const shortest = Math.min(before.length, after.length);
	for (let i = 0; i < shortest; i++) {
		if (before.charCodeAt(i) !== after.charCodeAt(i)) return i;
	}
	return shortest;
};

// Each bisection step prints the whole source twice, so a page carrying
// thousands of sites stops shrinking rather than holding up the report.
const SHRINK_BUDGET = 40;

/**
 * Bisect a finding down to the sites that carry it. Where neither half keeps it
 * the sites interact, and what is left stands as the report's repro.
 * @template S
 * @template {{ kind: string }} F
 * @param {(sites: S[]) => F | null} holds whether a subset still shows it
 * @param {S[]} sites every mutated site
 * @param {string} kind the kind to keep
 * @returns {S[]} the smallest subset found
 */
const shrink = (holds, sites, kind) => {
	let current = sites;
	let budget = SHRINK_BUDGET;
	while (current.length > 1 && budget > 0) {
		const half = Math.ceil(current.length / 2);
		const left = current.slice(0, half);
		const right = current.slice(half);
		budget -= 2;
		const keptLeft = holds(left);
		if (keptLeft !== null && keptLeft.kind === kind) {
			current = left;
			continue;
		}
		const keptRight = holds(right);
		if (keptRight !== null && keptRight.kind === kind) {
			current = right;
			continue;
		}
		break;
	}
	return current;
};

/**
 * How one language writes a program with some of its tokens spelled otherwise.
 * @template Site
 * @typedef {{ name: string, write: (site: Site) => string | null }} SiteRespelling
 */

/**
 * The respellings that may move the output. Those writing no site in common are
 * asked by one print of the program respelled by all of them, so only a program
 * that moves pays a print for each.
 * @template Site
 * @param {object} options what to ask
 * @param {readonly SiteRespelling<Site>[]} options.respellings the respellings asked
 * @param {readonly Site[]} options.sites every site of the program
 * @param {(respelling: SiteRespelling<Site>) => string} options.respell writes the program respelled at every site
 * @param {(text: string) => string} options.says what a text says, as a digest
 * @param {(text: string) => string} options.minify the printer
 * @param {string} options.source the program
 * @param {string} options.printed what the printer made of it
 * @returns {SiteRespelling<Site>[]} those to ask alone
 */
const movingRespellings = ({
	respellings,
	sites,
	respell,
	says,
	minify,
	source,
	printed
}) => {
	/** @type {{ members: SiteRespelling<Site>[], written: Set<Site> }[]} */
	const groups = [];
	for (const respelling of respellings) {
		const written = sites.filter((site) => respelling.write(site) !== null);
		if (written.length === 0) continue;
		let group = groups.find((one) =>
			written.every((site) => !one.written.has(site))
		);
		if (group === undefined) {
			group = { members: [], written: new Set() };
			groups.push(group);
		}
		group.members.push(respelling);
		for (const site of written) group.written.add(site);
	}
	/**
	 * @param {SiteRespelling<Site>[]} members a group
	 * @returns {boolean} whether respelling all of it moves the output, or what the program says
	 */
	const moves = (members) => {
		const mutated = respell({
			name: "every",
			write: (site) => {
				for (const respelling of members) {
					const written = respelling.write(site);
					if (written !== null) return written;
				}
				return null;
			}
		});
		if (mutated === source) return false;
		// One member moving what it says would drop the others with it.
		if (says(mutated) !== says(source)) return true;
		try {
			return minify(mutated) !== printed;
		} catch (_error) {
			return true;
		}
	};
	/** @type {SiteRespelling<Site>[]} */
	const moving = [];
	for (const { members } of groups) {
		if (moves(members)) moving.push(...members);
	}
	return moving;
};

// The answers a memo keeps: a source and what the last few passes made of it.
const REMEMBERED = 4;

/**
 * Remembers what a reading of a text answered for the last few texts, as the
 * relations ask one source the same under every preset.
 * @template T
 * @param {(text: string) => T} read the reading
 * @returns {(text: string) => T} it, read once for each text it remembers
 */
const remembering = (read) => {
	/** @type {Map<string, T>} */
	const answers = new Map();
	return (text) => {
		const known = answers.has(text);
		const answer = known ? /** @type {T} */ (answers.get(text)) : read(text);
		// Last again, as the oldest goes first.
		if (known) {
			answers.delete(text);
		} else if (answers.size === REMEMBERED) {
			answers.delete(/** @type {string} */ (answers.keys().next().value));
		}
		answers.set(text, answer);
		return answer;
	};
};

/**
 * Whether printing an already-printed source changes it. A printer that is done
 * is done, so a second pass that moves is work every build repeats.
 * @param {object} options what to hold to the relation
 * @param {(source: string) => string} options.minify the printer under test
 * @param {((printed: string) => string)=} options.reprint how its output is printed again, where a second minify would change it rather than print it
 * @param {string} options.source the input
 * @param {(text: string) => string} options.says what a text says, as a digest
 * @param {((printed: string, at: number) => { source: string, again: string } | null)=} options.repro cuts the difference down to what reproduces it
 * @returns {{ printed: string | null, reports: Report[] }} what it printed, and what moved
 */
const idempotence = ({ minify, reprint = minify, source, says, repro }) => {
	/** @type {string} */
	let printed;
	try {
		printed = minify(source);
	} catch (error) {
		return {
			printed: null,
			reports: [
				{ relation: "minify", what: "threw", repro: `    ${thrownText(error)}` }
			]
		};
	}
	// The same pass over the same text, which `purity` holds to one answer.
	if (printed === source && reprint === minify) return { printed, reports: [] };
	/** @type {string} */
	let again;
	try {
		again = reprint(printed);
	} catch (error) {
		// A printer that reads its own output back and throws is the strongest
		// finding there is, so it is reported rather than ending the sweep.
		return {
			printed,
			reports: [
				{
					relation: "idempotence",
					what: "threw",
					repro: `    ${thrownText(error)}`
				}
			]
		};
	}
	if (again === printed) return { printed, reports: [] };
	const kind = says(again) === says(printed) ? "bytes" : "differs";
	const at = firstDifference(printed, again);
	const cut = repro === undefined ? null : repro(printed, at);
	return {
		printed,
		reports: [
			{
				relation: "idempotence",
				what: `${kind}, ${signed(again.length - printed.length)}`,
				repro:
					cut === null
						? `    ${oneLine(
								printed.slice(at, at + 70),
								70
							)}\n      -> ${oneLine(again.slice(at, at + 70), 70)}`
						: `    ${oneLine(cut.source, 80)}\n      -> ${oneLine(
								cut.again,
								80
							)}`
			}
		]
	};
};

/**
 * The range a node sits in, as a span check reads it.
 * @typedef {{ what: string, start: number, end: number }} SpanParent
 */

/**
 * A node a span check reads. `after` is the furthest any earlier sibling
 * reached, or `-1` for the first; `inner` names the sub-ranges the node states
 * itself, each `-1` where this node has none. `structural` is false for a node
 * the walk hands over without placing it in the tree — a CSS comment arrives
 * from the tokenizer, before the rule holding it has even opened — so it is
 * held to its own offsets and to nothing about where it sits.
 * @typedef {{ what: string, start: number, end: number, parent: SpanParent | null, after: number, structural?: boolean, inner?: readonly [string, number, number][] }} SpanNode
 */

/**
 * Offsets read against an origin, so one construct's finding reads the same
 * wherever in a file it was found and groups with itself.
 * @param {number} origin what to measure from
 * @param {number} start a range's start
 * @param {number} end its end
 * @returns {string} the range relative to the origin
 */
const _relative = (origin, start, end) => `[${start - origin},${end - origin})`;

/**
 * Whether a tree's ranges say what the source says: nothing inverted, nothing
 * off the end of the source, and every sub-range inside the node that names it.
 * `contains` and `siblings` are asked for rather than assumed, because two of
 * webpack's three parsers owe one of them nothing — each adapter says which.
 * @param {object} options what to hold to the relation
 * @param {number} options.length the source's length
 * @param {(visit: (node: SpanNode) => void) => void} options.walk hands every node over, each after its parent
 * @param {boolean} options.contains whether a node's range must sit inside its parent's
 * @param {boolean} options.siblings whether two siblings' ranges may not overlap
 * @param {((start: number, end: number) => boolean)=} options.shared whether two siblings may both read this range, which one piece of source built them from
 * @returns {Report[]} what the ranges broke
 */
const spans = ({ length, walk, contains, siblings, shared }) => {
	/** @type {Report[]} */
	const reports = [];
	/**
	 * @param {string} what the violation and what carried it
	 * @param {string} detail the ranges that show it
	 * @returns {void}
	 */
	const report = (what, detail) => {
		reports.push({ relation: "spans", what, repro: `    ${detail}` });
	};
	walk((node) => {
		const { what, start, end, parent, after, structural, inner } = node;
		if (start > end) report(`inverted (${what})`, `[${start},${end})`);
		if (start < 0) report(`starts before the source (${what})`, `${start}`);
		if (end > length) {
			report(`ends past the source (${what})`, `${end - length} past the end`);
		}
		const placed = structural !== false;
		if (
			placed &&
			contains &&
			parent !== null &&
			(start < parent.start || end > parent.end)
		) {
			report(
				`escapes parent (${what} in ${parent.what})`,
				`${_relative(parent.start, start, end)} not inside ${_relative(
					parent.start,
					parent.start,
					parent.end
				)}`
			);
		}
		if (
			placed &&
			siblings &&
			after !== -1 &&
			start < after &&
			(shared === undefined || !shared(start, Math.min(after, end)))
		) {
			report(
				`overlaps an earlier sibling (${what})`,
				`${_relative(start, start, end)} starts ${
					after - start
				} before that sibling ended`
			);
		}
		if (inner === undefined) return;
		for (const [name, innerStart, innerEnd] of inner) {
			// `-1` is the node saying it has no such sub-range, which is not a
			// range that fails to sit inside it.
			if (innerStart === -1) continue;
			if (innerStart > innerEnd || innerStart < start || innerEnd > end) {
				report(
					`${name} outside its node (${what})`,
					`${_relative(start, innerStart, innerEnd)} not inside ${_relative(
						start,
						start,
						end
					)}`
				);
			}
		}
	});
	return reports;
};

/**
 * Turn a walk over one of webpack's accessor-based parsers into span nodes.
 *
 * WHY: neither a node's own range nor a ref to it is final while the walk is
 * inside it. Both parsers stream — an `@layer` rule is entered holding only its
 * six-byte prelude and has its end set once the body is read — and both recycle
 * refs per top-level node, so a range read on the way in, or read back through
 * a retained ref, is whatever was known at the time. Every range is therefore
 * read on the way out, and a node is held to its parent when the parent leaves,
 * which is the first moment both are settled.
 * @template P
 * @param {object} options how to drive that parser
 * @param {number} options.length the source's length
 * @param {(enter: (path: P) => void, exit: (path: P) => void) => void} options.run registers the pair for every node type and runs the walk
 * @param {(path: P) => string} options.name what to call the current node in a report
 * @param {(path: P) => readonly [string, number, number][] | undefined} options.inner the sub-ranges the current node states
 * @param {(path: P) => number} options.start the current node's start
 * @param {(path: P) => number} options.end its end
 * @param {((path: P) => boolean)=} options.structural whether the walk places this node in the tree (default: every node)
 * @returns {(visit: (node: SpanNode) => void) => void} the walk `spans` reads
 */
const pathSpanWalk =
	({ length, run, name, inner, start, end, structural = () => true }) =>
	(visit) => {
		/**
		 * @typedef {object} SpanFrame
		 * @property {string} what what to call it
		 * @property {number} start its start, once it has left
		 * @property {number} end its end, once it has left
		 * @property {readonly [string, number, number][] | undefined} inner its sub-ranges
		 * @property {boolean} placed whether the walk put it where it belongs
		 * @property {SpanFrame[]} children what it held, each settled
		 */
		/** @type {SpanFrame} */
		const root = {
			what: "source",
			start: 0,
			end: length,
			inner: undefined,
			placed: true,
			children: []
		};
		/** @type {SpanFrame[]} */
		const stack = [root];
		/**
		 * Hand one settled node's children over, each against the node and against
		 * how far the ones before it reached.
		 * @param {SpanFrame} frame the node they sat in
		 * @returns {void}
		 */
		const emit = (frame) => {
			let reached = -1;
			// WHY: source order, not visit order — CSS consumes a block into
			// separate declaration and child-rule lists (§5.4.2), so a rule written
			// between two declarations is walked after both. What is owed is that
			// two siblings' ranges do not overlap, never the order they arrive in.
			frame.children.sort((a, b) => a.start - b.start || a.end - b.end);
			for (const child of frame.children) {
				visit({
					what: child.what,
					start: child.start,
					end: child.end,
					parent: { what: frame.what, start: frame.start, end: frame.end },
					after: reached,
					structural: child.placed,
					inner: child.inner
				});
				// A node the walk never placed says nothing about how far its
				// siblings reach, so it does not move the mark either.
				if (child.placed) reached = Math.max(reached, child.end);
			}
			// Held no longer than they are read: a document is one walk, and keeping
			// every node's children would retain the whole tree a second time.
			frame.children.length = 0;
		};
		run(
			(path) => {
				stack.push({
					what: name(path),
					start: 0,
					end: 0,
					inner: undefined,
					placed: true,
					children: []
				});
			},
			(path) => {
				// A walk that exits more than it entered would pop the root and read
				// every node after it against nothing.
				if (stack.length === 1) return;
				const frame = /** @type {SpanFrame} */ (stack.pop());
				frame.start = start(path);
				frame.end = end(path);
				frame.inner = inner(path);
				frame.placed = structural(path);
				stack[stack.length - 1].children.push(frame);
				emit(frame);
			}
		);
		emit(root);
	};

/**
 * One node to hold to its own source. `said` is the subtree digested as it
 * stands, which has to be read while the tree it came from is still current;
 * `reparse` digests what the node's own bytes parse to on their own, and
 * answers null where the parser will not take them out of context.
 * @typedef {{ what: string, said: string, reparse: () => string | null }} SliceCandidate
 */

/**
 * Whether a node's own source says what the node does: the bytes between its
 * offsets, parsed on their own, give that node back.
 *
 * WHY: the candidates are collected before any of them is reparsed, and each
 * carries its digest rather than a way to compute one. Every parser here keeps
 * one set of node columns, so a reparse in the middle of a walk pulls the tree
 * out from under it — it crashed in `_walkRule` rather than reporting anything.
 *
 * A node the parser refuses out of context is skipped rather than reported:
 * `await x` outside an async function, a `<td>` outside its table. What each
 * language can normalize it does first — HTML reparses in the node's own
 * insertion mode, handing its parent to the fragment parsing algorithm — so
 * what is skipped is what no context would settle.
 * @param {Iterable<SliceCandidate>} candidates every node worth slicing, already digested
 * @returns {{ reports: Report[], read: number, skipped: number }} what broke, and how many answered
 */
const sliceRelation = (candidates) => {
	/** @type {Report[]} */
	const reports = [];
	let read = 0;
	let skipped = 0;
	for (const candidate of candidates) {
		const again = candidate.reparse();
		if (again === null) {
			skipped++;
			continue;
		}
		read++;
		if (again === candidate.said) continue;
		reports.push({
			relation: "slices",
			what: `parses to something else on its own (${candidate.what})`,
			repro: `    ${candidate.said}\n      -> ${again}`
		});
	}
	return { reports, read, skipped };
};

// How many characters a digest gathers before it hashes them.
const HASHER_BUFFER = 65536;

/**
 * An incremental digest, so a source's whole tree never has to be held as one
 * string to be compared with another run of it.
 * @returns {{ update: (text: string) => void, hex: () => string }} the digest
 */
const hasher = () => {
	const hash = createHash("sha256");
	// Each call into the hash costs more than a short text does, so they join.
	let pending = "";
	return {
		update: (text) => {
			pending += text;
			if (pending.length > HASHER_BUFFER) {
				hash.update(pending);
				pending = "";
			}
		},
		hex: () => hash.update(pending).digest("hex")
	};
};

/**
 * One source to parse more than once. `digest` has to carry what the parse
 * derived and not only where it read — an interned name or a cached word is
 * exactly what a second parse can get wrong while every offset stays right.
 * @typedef {{ what: string, digest: () => string }} PuritySource
 */

/**
 * Whether a parser carries nothing from one source into the next: reading the
 * same bytes again gives the same answer.
 *
 * Every source is read once before any is read a second time, so what sits
 * between a source's two readings is every other source — which is the shape a
 * build has, and the one a cache keyed on the last input gets wrong. A source
 * that disagrees is read a third time back to back, which says which of the two
 * it is: state another parse left, or a parse that is not even repeatable.
 * @param {readonly PuritySource[]} sources every source, each read twice
 * @returns {{ reports: Report[], read: number }} what disagreed, and how many were read
 */
const purityRelation = (sources) => {
	const first = sources.map((source) => source.digest());
	/** @type {Report[]} */
	const reports = [];
	for (let index = 0; index < sources.length; index++) {
		const again = sources[index].digest();
		if (again === first[index]) continue;
		const third = sources[index].digest();
		reports.push({
			relation: "purity",
			what:
				third === again
					? "reads differently once something else has been read"
					: "reads differently every time",
			repro: `    ${sources[index].what}`
		});
	}
	return { reports, read: sources.length };
};

/**
 * The part of a node's accessor its numbering is read from.
 * @typedef {{ type: () => number, start: () => number, end: () => number, ordinal: () => number }} NumberedPath
 */

/**
 * One run of a syntax's processor, handing `visit` every node of the `types`.
 * @template {object} T
 * @typedef {(types: number[], visit: (path: NumberedPath) => void, options: T) => void} NumberedRun
 */

/**
 * Whether `ordinal()` names one node, and the same one in every run: no two
 * nodes of a walk or a print share a number, and a second walk that leaves the
 * comments out, or skips the same types, numbers what it visits alike.
 * @template {object} T
 * @param {object} options what to hold to the relation
 * @param {NumberedRun<T>} options.walk walks the source
 * @param {NumberedRun<{ mode: "beautify" | "minify" }>} options.print prints the source
 * @param {Record<string, number | string>} options.types the syntax's node types by name
 * @param {T[]} options.walks the options of each walk to repeat
 * @returns {Report[]} what is numbered twice or differently
 */
const numberingRelation = ({ walk, print, types, walks }) => {
	/** @type {Report[]} */
	const reports = [];
	/** @type {Set<number>} */
	const every = new Set();
	/** @type {Set<number>} */
	const comments = new Set();
	for (const [name, type] of Object.entries(types)) {
		if (typeof type !== "number") continue;
		every.add(type);
		if (/Comment/.test(name)) comments.add(type);
	}
	/**
	 * @template {object} O
	 * @param {NumberedRun<O>} run the walk or the print
	 * @param {O} options the run's options
	 * @param {number[]} visited the node types it visits
	 * @returns {Map<number, { type: number, text: string }> | null} its nodes by number, null where the parser refuses the source
	 */
	const nodesOf = (run, options, visited) => {
		/** @type {Map<number, { type: number, text: string }>} */
		const nodes = new Map();
		/** @type {string[]} */
		const twice = [];
		let refused = false;
		try {
			run(
				visited,
				(path) => {
					const ordinal = path.ordinal();
					const type = path.type();
					const text = `${type}:${path.start()}-${path.end()}`;
					const other = nodes.get(ordinal);
					if (other !== undefined) {
						twice.push(`${ordinal} is ${other.text} and ${text}`);
					}
					nodes.set(ordinal, { type, text });
				},
				options
			);
		} catch (err) {
			// What was found before a run stopped still counts.
			if (
				!(err instanceof SyntaxError) &&
				twice.length === 0 &&
				reports.length === 0
			) {
				throw err;
			}
			refused = true;
		}
		if (twice.length > 0) {
			reports.push({
				relation: "numbering",
				what: `numbers ${twice.length} nodes twice under ${JSON.stringify(options)}`,
				repro: `    ${twice[0]}`
			});
		}
		return refused ? null : nodes;
	};
	for (const options of walks) {
		const first = nodesOf(walk, options, [...every]);
		const second = nodesOf(
			walk,
			options,
			[...every].filter((type) => !comments.has(type))
		);
		/** @type {string | undefined} */
		let differ;
		if (first === null || second === null) {
			if (first !== second) differ = "only one of two walks is refused";
		} else {
			let left = second.size;
			for (const [ordinal, { type, text }] of first) {
				if (comments.has(type)) continue;
				left--;
				const other = second.get(ordinal);
				if (other !== undefined && other.text === text) continue;
				differ = `${ordinal} is ${text}, then ${other && other.text}`;
				break;
			}
			if (differ === undefined && left !== 0) {
				differ = `the second walk visits ${left} more`;
			}
		}
		if (differ !== undefined) {
			reports.push({
				relation: "numbering",
				what: `numbers a node differently without comments under ${JSON.stringify(options)}`,
				repro: `    ${differ}`
			});
		}
	}
	// A print builds nodes to print that a walk drops, so each mode is run too.
	for (const mode of /** @type {const} */ (["beautify", "minify"])) {
		nodesOf(print, { mode }, [...every]);
	}
	return reports;
};

/**
 * Whether a print keeps every notice its source carries: a comment the
 * language's minifier is bound to keep, a license or one a browser or server
 * reads. They are counted, as a print may move one.
 * @param {(text: string) => number | null} count how many notices a text carries, null where it cannot be read
 * @param {string} source the input
 * @param {string} printed what a preset printed of it
 * @returns {Report[]} one finding where the print carries fewer
 */
const noticeRelation = (count, source, printed) => {
	const before = count(source);
	const after = count(printed);
	if (before === null || after === null || after >= before) return [];
	return [
		{
			relation: "notices",
			what: `dropped ${before - after} of ${before} notices`,
			repro: `    ${oneLine(printed, 80)}`
		}
	];
};

/**
 * Whether a print says what its source does: both read by the language's own
 * parser to one digest of what they mean, with their spelling set aside.
 * @param {string} said what the source means
 * @param {string | null} printed what the print means, null where it does not parse
 * @returns {Report[]} one finding where they part, cut to where they do
 */
const meaningRelation = (said, printed) => {
	if (printed === said) return [];
	if (printed === null) {
		return [
			{
				relation: "meaning",
				what: "the print does not parse",
				repro: `    ${oneLine(said, 80)}`
			}
		];
	}
	const at = firstDifference(said, printed);
	const from = Math.max(0, at - 40);
	return [
		{
			relation: "meaning",
			what: "the print says something else",
			repro: `    ${oneLine(said.slice(from, at + 40), 80)}\n      -> ${oneLine(
				printed.slice(from, at + 40),
				80
			)}`
		}
	];
};

/**
 * The source cut short just inside the first of each construct past its
 * midpoint, or the first anywhere when none lies past it: the end of the input
 * is where the tokenizer closes what the source left open.
 * @param {string} source a document
 * @param {readonly [string, RegExp][]} patterns each construct, global, ending where its cut lands
 * @returns {[string, string][]} `[where, cut]` for each construct it holds
 */
const cutsAt = (source, patterns) => {
	/** @type {[string, string][]} */
	const cuts = [];
	for (const [where, pattern] of patterns) {
		pattern.lastIndex = source.length >> 1;
		let match = pattern.exec(source);
		if (match === null) {
			pattern.lastIndex = 0;
			match = pattern.exec(source);
		}
		if (match === null) continue;
		const at = match.index + match[0].length;
		if (at < source.length) cuts.push([where, source.slice(0, at)]);
	}
	return cuts;
};

/**
 * One block of code as precise coverage counts it: how often it was entered,
 * where it is, and the function holding it.
 * @typedef {{ count: number, where: string, owner: string }} BlockCount
 */

/**
 * What one run counted: `blocks` how often each block was entered, by block;
 * `enteredOf` how often one was, listed or not.
 * @typedef {{ blocks: Map<string, BlockCount>, enteredOf: (key: string) => number }} RunCounts
 */

/** @typedef {{ start: number, end: number, count: number }} CountedRange */

/**
 * What `blockCounter` returns: `count` runs a function and answers how often
 * each block was entered meanwhile; `stop` ends the counting.
 * @typedef {{ count: (run: () => void) => RunCounts, stop: () => void }} BlockCounter
 */

/**
 * V8 lists no block entered as often as the code around it, so one it leaves
 * out was entered as often as the innermost range listed around it.
 * @param {readonly CountedRange[] | undefined} ranges the ranges listed for the block's function, undefined where it did not run
 * @param {number} start where the block starts
 * @param {number} end where it ends
 * @returns {number} how often the block was entered
 */
const enteredWithin = (ranges, start, end) => {
	/** @type {CountedRange | undefined} */
	let innermost;
	for (const range of ranges || []) {
		if (range.start > start || range.end < end) continue;
		if (
			innermost === undefined ||
			range.end - range.start <= innermost.end - innermost.start
		) {
			innermost = range;
		}
	}
	return innermost === undefined ? 0 : innermost.count;
};

/**
 * Counts the blocks inside the functions under one directory a run enters,
 * through V8's precise coverage, which unlike time are alike on every machine.
 * Native work (a RegExp, `indexOf`), calls (an inlined one goes uncounted) and
 * code compiled before it starts are not counted, so what it measures loads after.
 * @param {string} dir the directory whose scripts count
 * @returns {BlockCounter | null} the counter, null where the runtime cannot count
 */
const blockCounter = (dir) => {
	const prefixes = [
		path.join(dir, path.sep),
		pathToFileURL(path.join(dir, path.sep)).href
	];
	/** @type {import("inspector").Session} */
	let session;
	/** @type {Map<string, number[]>} */
	const lineStarts = new Map();
	/**
	 * @param {string} file a script's path
	 * @param {number} offset an offset into it
	 * @returns {number} the line the offset is on
	 */
	const lineOf = (file, offset) => {
		let starts = lineStarts.get(file);
		if (starts === undefined) {
			starts = [0];
			const text = fs.readFileSync(file, "utf8");
			for (let i = 0; i < text.length; i++) {
				if (text.charCodeAt(i) === 10) starts.push(i + 1);
			}
			lineStarts.set(file, starts);
		}
		// The first line starting past the offset, whose index is the number of
		// the line before it.
		let low = 0;
		let high = starts.length;
		while (low < high) {
			const middle = (low + high) >> 1;
			if (starts[middle] <= offset) low = middle + 1;
			else high = middle;
		}
		return low;
	};
	/**
	 * @returns {import("inspector").Profiler.ScriptCoverage[]} every count since the last take, which resets them
	 */
	const take = () => {
		/** @type {import("inspector").Profiler.ScriptCoverage[] | undefined} */
		let scripts;
		/** @type {Error | null} */
		let failure = null;
		session.post("Profiler.takePreciseCoverage", (error, answer) => {
			failure = error;
			scripts = answer && answer.result;
		});
		if (failure !== null) throw failure;
		// An inspector that answers later than the call cannot count a run.
		if (scripts === undefined) throw new Error("no coverage answered");
		return scripts;
	};
	try {
		const { Session } = require("inspector");

		session = new Session();
		session.connect();
		session.post("Profiler.enable");
		session.post("Profiler.startPreciseCoverage", {
			callCount: true,
			detailed: true
		});
		take();
	} catch (_err) {
		return null;
	}
	return {
		count: (run) => {
			take();
			run();
			/** @type {Map<string, BlockCount>} */
			const blocks = new Map();
			/** @type {Map<string, CountedRange[]>} */
			const listed = new Map();
			for (const { url, functions } of take()) {
				const prefix = prefixes.find((one) => url.startsWith(one));
				if (prefix === undefined) continue;
				const file = path.join(dir, url.slice(prefix.length));
				const name = path.relative(path.dirname(dir), file);
				for (const { functionName, ranges } of functions) {
					const inside = `${name}:${ranges[0].startOffset}:${ranges[0].endOffset}`;
					listed.set(
						inside,
						ranges.map(({ startOffset, endOffset, count }) => ({
							start: startOffset,
							end: endOffset,
							count
						}))
					);
					// The first range counts calls, which a call V8 inlined skips.
					for (let i = 1; i < ranges.length; i++) {
						const { startOffset, endOffset, count } = ranges[i];
						const key = `${inside}:${startOffset}:${endOffset}`;
						const known = blocks.get(key);
						if (known !== undefined) {
							known.count += count;
						} else if (count > 0) {
							const owner = `${name} ${functionName || "(anonymous)"}`;
							blocks.set(key, {
								count,
								where: `${owner}, line ${lineOf(file, startOffset)}`,
								owner
							});
						}
					}
				}
			}
			return {
				blocks,
				enteredOf: (key) => {
					const [name, from, to, start, end] = key.split(":", 5);
					return enteredWithin(
						listed.get(`${name}:${from}:${to}`),
						Number(start),
						Number(end)
					);
				}
			};
		},
		stop: () => {
			session.post("Profiler.stopPreciseCoverage");
			session.post("Profiler.disable");
			session.disconnect();
		}
	};
};

// A block entered once per unit of input is entered twice as often when the
// input doubles, and one inside a loop over the input four times as often.
const SCALING_GROWTH = 3;
// Below 16 entries per unit of input a block is not the work's bulk, only a
// spelling the larger input happens to have more of, such as a longer number.
const SCALING_FLOOR = 16;

/**
 * Whether the work grows in proportion to the input: every block entered at
 * least `SCALING_FLOOR` times per unit of the doubled input, and more than
 * `SCALING_GROWTH` times as often as at the size itself, is a finding.
 * @param {(size: number) => RunCounts} counted how often each block is entered for the input at a size
 * @param {number} size the smaller size
 * @returns {Report[]} one per function holding such a block, its fastest growing first
 */
const scalingRelation = (counted, size) => {
	const small = counted(size);
	const { blocks: large } = counted(2 * size);
	/** @type {Map<string, Report & { growth: number }>} */
	const worst = new Map();
	for (const [key, { count, where, owner }] of large) {
		if (count < SCALING_FLOOR * 2 * size) continue;
		const before = small.enteredOf(key);
		const growth = count / before;
		if (growth <= SCALING_GROWTH) continue;
		const known = worst.get(owner);
		if (known !== undefined && known.growth >= growth) continue;
		worst.set(owner, {
			relation: "scaling",
			what: `a block is entered ${growth.toFixed(
				1
			)}× as often for twice the input`,
			repro: `    ${where}: ${before} at ${size}, ${count} at ${2 * size}`,
			growth
		});
	}
	return [...worst.values()]
		.sort((a, b) => b.growth - a.growth)
		.map(({ relation, what, repro }) => ({ relation, what, repro }));
};

module.exports = {
	blockCounter,
	cutsAt,
	enteredWithin,
	firstDifference,
	hasher,
	idempotence,
	meaningRelation,
	movingRespellings,
	noticeRelation,
	numberingRelation,
	oneLine,
	pathSpanWalk,
	purityRelation,
	remembering,
	scalingRelation,
	shrink,
	signed,
	sliceRelation,
	spans,
	thrownText
};
