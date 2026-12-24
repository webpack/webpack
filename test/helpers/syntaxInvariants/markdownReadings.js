/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { parser } = require("../../../lib/markdown/syntax");
const { oneLine, thrownText } = require("./relations");

/** @import { Report } from "./relations.js" */

const { TokenType, Tokenizer, tokenize } = parser;

/** How much of a text a finding shows. */
const SHOWN = 200;

const PLANTED = new Error("planted by the entries relation");
const PROBE = "> - *a*\n>\n> ```\n";

class RecordingTokenizer extends Tokenizer {
	constructor() {
		super();
		/** @type {string[]} */
		this.events = [];
		/** @type {((count: number) => void) | undefined} */
		this.act = undefined;
	}

	/**
	 * @param {string} input source
	 * @param {number} type token kind
	 * @param {number} start token start
	 * @param {number} end token end
	 * @returns {void}
	 */
	onEnter(input, type, start, end) {
		this.events.push(`+${type}@${start}-${end}:${input.length}`);
		if (this.act !== undefined) this.act(this.events.length);
	}

	/**
	 * @param {string} input source
	 * @param {number} type token kind
	 * @param {number} start token start
	 * @param {number} end token end
	 * @returns {void}
	 */
	onExit(input, type, start, end) {
		this.events.push(`-${type}@${start}-${end}:${input.length}`);
	}

	/**
	 * @param {string} input source
	 * @param {string} code problem code
	 * @param {number} start problem start
	 * @param {number} end problem end
	 * @param {"error" | "warning"} severity problem severity
	 * @returns {void}
	 */
	onParseError(input, code, start, end, severity) {
		this.events.push(`${severity}:${code}@${start}-${end}:${input.length}`);
	}
}

/** @typedef {[string, (tokenizer: RecordingTokenizer, text: string) => void]} Entry */

/** @type {Entry[]} */
const ENTRIES = [
	[
		"tokenize",
		(tokenizer, text) => {
			tokenizer.tokenize(text);
		}
	],
	[
		"tokenizeText",
		(tokenizer, text) => {
			tokenizer.tokenizeText(text, 0, text.length);
		}
	]
];

/**
 * Whether the tokenizer's class and its function read a document alike, each
 * token inside the one around it, and whether a handler that throws, or starts
 * another run, leaves the next one alone.
 * @param {string} source a document
 * @returns {Report[]} what is read apart
 */
const markdownReadings = (source) => {
	/** @type {Report[]} */
	const reports = [];
	/**
	 * @param {string} what what broke it
	 * @param {string} expected what was read first
	 * @param {string} got what is read now
	 * @returns {void}
	 */
	const same = (what, expected, got) => {
		if (expected === got) return;
		reports.push({
			relation: "entries",
			what,
			repro: `    ${oneLine(expected, SHOWN)}\n    then ${oneLine(got, SHOWN)}`
		});
	};
	/**
	 * @param {RecordingTokenizer} tokenizer a tokenizer
	 * @param {Entry[1]} read how it is entered
	 * @param {string} text what it reads
	 * @returns {string} what its handlers were told
	 */
	const told = (tokenizer, read, text) => {
		tokenizer.events = [];
		read(tokenizer, text);
		return tokenizer.events.join(" ");
	};
	/**
	 * @param {string} text what to read
	 * @param {number} pos where from
	 * @param {(() => void)=} act what the first entered token does
	 * @returns {string} what the callbacks were told
	 */
	const called = (text, pos, act) => {
		/** @type {string[]} */
		const events = [];
		/** @type {[number, number, number][]} */
		const open = [];
		const end = tokenize(text, pos, {
			enter: (input, type, start, stop) => {
				events.push(`+${type}@${start}-${stop}:${input.length}`);
				const parent = open[open.length - 1];
				if (parent !== undefined && (start < parent[1] || stop > parent[2])) {
					same("a token stands outside its parent", "", events.join(" "));
				}
				open.push([type, start, stop]);
				if (act !== undefined && events.length === 1) act();
			},
			exit: (input, type, start, stop) => {
				events.push(`-${type}@${start}-${stop}:${input.length}`);
				same("exits", String(open.pop()), String([type, start, stop]));
			},
			parseError: (input, code, start, stop, severity) => {
				events.push(`${severity}:${code}@${start}-${stop}:${input.length}`);
			}
		});
		same("tokens left open", "", open.join(" "));
		same("where it ends", String(text.length), String(end));
		return events.join(" ");
	};

	const tokenizer = new RecordingTokenizer();
	const [[, whole]] = ENTRIES;
	const all = called(source, 0);
	same("a tokenizer's handlers", all, told(tokenizer, whole, source));
	same("with no callback", String(source.length), `${tokenize(source)}`);
	same(
		"with no handler",
		String(source.length),
		`${new Tokenizer().tokenize(source)}`
	);
	const middle = source.length >> 1;
	same(
		"from the middle",
		called(source, middle),
		told(
			tokenizer,
			(one, text) => {
				one.tokenize(text, middle);
			},
			source
		)
	);
	const probed = called(PROBE, 0);
	let inner = probed;
	const outer = called(source, 0, () => {
		inner = called(PROBE, 0);
	});
	same("around another run", all, outer);
	same("inside another run", probed, inner);

	for (const [name, read] of ENTRIES) {
		const alone = told(tokenizer, read, source);
		if (name === "tokenizeText") {
			const wrap = `${TokenType.chunkText}@0-${source.length}:${source.length}`;
			same(
				"what a text's tokens stand in",
				source === "" ? alone : `+${wrap} -${wrap}`,
				source === ""
					? alone
					: `${tokenizer.events[0]} ${tokenizer.events[tokenizer.events.length - 1]}`
			);
		}
		for (const [other, reenter] of ENTRIES) {
			let refused = "";
			let entered = false;
			tokenizer.act = () => {
				if (entered) return;
				entered = true;
				try {
					reenter(tokenizer, PROBE);
				} catch (err) {
					refused = thrownText(err);
				}
			};
			const around = told(tokenizer, read, source);
			tokenizer.act = undefined;
			same(`${name} around a refused ${other}`, alone, around);
			if (entered && !/already tokenizing/.test(refused)) {
				same(`${other} inside ${name}`, "a refusal", refused);
			}
		}
		tokenizer.act = () => {
			throw PLANTED;
		};
		let threw = "";
		try {
			told(tokenizer, read, source);
		} catch (err) {
			threw = thrownText(err);
		}
		tokenizer.act = undefined;
		same(
			`${name}'s handler error`,
			alone.includes("+") ? thrownText(PLANTED) : "",
			threw
		);
		same(
			`what ${name} holds once done`,
			"|0|0",
			`${tokenizer._source}|${tokenizer._lines.length}|${tokenizer._lineIndex}`
		);
		same(`${name} after its error`, alone, told(tokenizer, read, source));
	}
	return reports;
};

module.exports = { markdownReadings };
