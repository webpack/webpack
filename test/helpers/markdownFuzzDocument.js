/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @typedef {"commonmark" | "gfm"} Dialect */

const MAX_DEPTH = 3;
// No astral symbol: beside `*` webpack reads one whole on purpose, the
// references in halves (docs/syntax.md).
const WORDS = [
	"alpha",
	"beta",
	"snake_case_name",
	"2 * 3",
	"a*b",
	"é",
	"1986.",
	"x-y",
	"#1",
	"50%",
	"(c)",
	"end!"
];
const ESCAPES = [
	"\\*",
	"\\_",
	"\\[",
	"\\#",
	"\\`",
	"\\\\",
	"\\|",
	"\\<",
	"\\-"
];
const ENTITIES = ["&amp;", "&copy;", "&#42;", "&#x5F;", "&nbsp;", "&unknown;"];
const DESTINATIONS = [
	"/a",
	"https://example.com/a?b=1&c=2",
	"<a b>",
	"a(b)c",
	"#top",
	"<>",
	"a\\)b",
	"%20&amp;"
];
const TITLES = ["", "", ' "t"', " 't \"q\"'", " (t)", ' "a &amp; \\"b\\""'];
const LABELS = ["one", "Two Words", "*three*", "fo\\]ur"];
const HTML_INLINES = ["<b>", "</b>", "<br />", '<a href="x">', "<!-- c -->"];
const HTML_BLOCKS = [
	["<div>", "*text*", "</div>"],
	["<!-- a", "", "b -->"],
	["<pre>", "  a", "", "*b*", "</pre>"],
	["<details>", "<summary>s</summary>", ""],
	["<x-y>", "text", "</x-y>"]
];
const LANGUAGES = ["", "js", "js {1,3}", "c++ title=a", "a\\*b &amp;"];
const CODE_LINES = ["let a = 1;", "", "  indented", "```", "~~~", "# x", "- y"];
const BREAKS = ["---", "***", "* * *", "___", " - - -"];

/**
 * Writes whole Markdown documents: nested containers, tables, references and
 * every inline, laid out the ways people write them.
 * @param {number} seed the seed
 * @param {(seed: number) => () => number} createRandom the stream a seed gives
 * @returns {(dialect: Dialect) => string} the next document per call
 */
const createMarkdownDocumentGenerator = (seed, createRandom) => {
	const random = createRandom(seed);
	/** @type {Dialect} */
	let dialect = "commonmark";

	/**
	 * @param {number} most an exclusive bound
	 * @returns {number} an integer below it
	 */
	const below = (most) => Math.floor(random() * most);
	/**
	 * @template T
	 * @param {readonly T[]} list choices
	 * @returns {T} one of them
	 */
	const pick = (list) => list[below(list.length)];
	/**
	 * @param {number} share how often, from 0 to 1
	 * @returns {boolean} whether it is this time
	 */
	const chance = (share) => random() < share;

	/**
	 * @param {number} depth how deep inlines may still nest
	 * @returns {string} one inline
	 */
	const inline = (depth) => {
		const gfm = dialect === "gfm";
		switch (depth > 0 ? below(gfm ? 15 : 12) : below(4)) {
			case 0:
			case 1:
				return pick(WORDS);
			case 2:
				return pick(ESCAPES);
			case 3:
				return pick(ENTITIES);
			case 4: {
				const mark = pick(["*", "_"]);
				return `${mark}${inlines(depth - 1)}${mark}`;
			}
			case 5: {
				const mark = pick(["**", "__", "***"]);
				return `${mark}${inlines(depth - 1)}${mark}`;
			}
			case 6:
				return pick(["`a`", "`` a`b ``", "` a `", "`*x*`", "`a|b`"]);
			case 7:
				return `[${inlines(depth - 1)}](${pick(DESTINATIONS)}${pick(TITLES)})`;
			case 8:
				return `![${inlines(depth - 1)}](${pick(DESTINATIONS)}${pick(TITLES)})`;
			case 9: {
				const label = pick(LABELS);
				return pick([
					`[${label}]`,
					`[${label}][]`,
					`[${inlines(depth - 1)}][${label}]`,
					`![${label}]`
				]);
			}
			case 10:
				return pick(["<https://a.b/c?d>", "<a@b.co>"]);
			case 11:
				return pick(HTML_INLINES);
			case 12:
				return `~~${inlines(depth - 1)}~~`;
			case 13:
				return pick(["https://a.b/c_d", "www.a.b/(c)", "a_b@c.co"]);
			default:
				return "[^note]";
		}
	};
	/**
	 * @param {number} depth how deep inlines may still nest
	 * @returns {string} some inlines on one line
	 */
	const inlines = (depth) => {
		let out = inline(depth);
		for (let i = below(4); i > 0; i--) {
			out += `${chance(0.75) ? " " : ""}${inline(depth)}`;
		}
		return out;
	};

	/**
	 * @returns {string[]} a paragraph's lines
	 */
	const paragraph = () => {
		const lines = [inlines(2)];
		for (let i = below(3); i > 0; i--) {
			lines[lines.length - 1] += pick(["", "", "  ", "\\"]);
			lines.push(`${pick(["", "", " ", " ".repeat(4)])}${inlines(2)}`);
		}
		return lines;
	};

	/**
	 * @param {string[]} lines a block's lines
	 * @param {string} first what its first line opens with
	 * @param {string} rest what each later line opens with
	 * @param {boolean} blank whether a blank line keeps its prefix
	 * @returns {string[]} the lines inside a container
	 */
	const prefixed = (lines, first, rest, blank) =>
		lines.map((line, i) =>
			i === 0 ? first + line : line === "" && !blank ? "" : rest + line
		);

	/**
	 * @param {number} depth how deep containers may still nest
	 * @returns {string[]} a list's lines
	 */
	const list = (depth) => {
		const ordered = chance(0.4);
		const mark = pick(ordered ? [".", ")"] : ["-", "*", "+"]);
		const loose = chance(0.4);
		const padding = " ".repeat(1 + below(4));
		const start = pick([0, 1, 1, 2, 9, 10]);
		/** @type {string[]} */
		const lines = [];
		const count = 1 + below(3);
		for (let i = 0; i < count; i++) {
			const marker = `${ordered ? start + i : ""}${mark}${padding}`;
			const task =
				dialect === "gfm" && chance(0.3) ? pick(["[ ] ", "[x] ", "[X] "]) : "";
			const content = chance(0.1)
				? [""]
				: task
					? paragraph()
					: blocks(depth - 1, 1 + below(2), loose);
			if (i > 0 && loose) lines.push("");
			lines.push(
				...prefixed(
					content,
					content[0] === "" ? marker.trimEnd() : marker + task,
					" ".repeat(marker.length),
					false
				)
			);
		}
		return lines;
	};

	/**
	 * @returns {string[]} a table's lines
	 */
	const table = () => {
		const columns = 1 + below(3);
		const outer = columns === 1 || chance(0.7);
		/**
		 * @param {() => string} cell the next cell per call
		 * @param {number} count how many cells the row holds
		 * @returns {string} a row
		 */
		const row = (cell, count) => {
			const cells = Array.from({ length: count }, cell).join(" | ");
			return outer ? `| ${cells} |` : cells;
		};
		const cell = () => pick([inlines(1), "a \\| b", "`a \\| b`", "x"]);
		const lines = [
			row(cell, columns),
			row(() => pick(["---", ":--", "--:", ":-:", "-"]), columns)
		];
		for (let i = below(4); i > 0; i--) {
			lines.push(row(cell, Math.max(1, columns + below(3) - 1)));
		}
		return lines;
	};

	/**
	 * @param {number} depth how deep containers may still nest
	 * @returns {string[]} one block's lines
	 */
	const block = (depth) => {
		switch (below((depth > 0 ? 12 : 9) + (dialect === "gfm" ? 1 : 0))) {
			case 0:
			case 1:
				return paragraph();
			case 2: {
				const level = "#".repeat(1 + below(6));
				return [`${level} ${inlines(1)}${pick(["", "", " #", ` ${level}`])}`];
			}
			case 3:
				return [...paragraph(), pick(["===", "---", "-", "="])];
			case 4: {
				const fence = pick(["```", "~~~", "````"]);
				return [
					`${fence}${pick(LANGUAGES)}`,
					...Array.from({ length: below(4) }, () => pick(CODE_LINES)).filter(
						(line) => !line.startsWith(fence)
					),
					fence
				];
			}
			case 5:
				return [`    ${pick(WORDS)}`, `    ${pick(CODE_LINES)}`, "    z"];
			case 6:
				return [pick(BREAKS)];
			case 7:
				return pick(HTML_BLOCKS);
			case 8:
				return [`[${pick(LABELS)}]: ${pick(DESTINATIONS)}${pick(TITLES)}`];
			case 9:
				return depth > 0 ? list(depth) : table();
			case 10:
				return list(depth);
			case 11: {
				const inner = blocks(depth - 1, 1 + below(3), true);
				const mark = pick(["> ", "> ", ">"]);
				const lines = prefixed(inner, mark, mark, true);
				// A paragraph's last line may drop its mark.
				if (chance(0.2)) lines.push(pick(WORDS));
				return lines;
			}
			default:
				return table();
		}
	};
	/**
	 * @param {number} depth how deep containers may still nest
	 * @param {number} count how many blocks
	 * @param {boolean} spaced whether blank lines part them all
	 * @returns {string[]} their lines
	 */
	const blocks = (depth, count, spaced) => {
		const lines = [...block(depth)];
		for (let i = 1; i < count; i++) {
			if (spaced || chance(0.3)) lines.push("");
			lines.push(...block(depth));
		}
		return lines;
	};

	return (given) => {
		dialect = given;
		const lines = blocks(MAX_DEPTH, 1 + below(6), chance(0.8));
		for (const label of LABELS) {
			if (chance(0.6)) {
				lines.push("", `[${label}]: ${pick(DESTINATIONS)}${pick(TITLES)}`);
			}
		}
		if (dialect === "gfm" && chance(0.6)) {
			lines.push(
				"",
				...prefixed(blocks(1, 1, true), "[^note]: ", " ".repeat(4), false)
			);
		}
		return `${lines.join(chance(0.15) ? "\r\n" : "\n")}${pick(["\n", "\n", ""])}`;
	};
};

module.exports = { createMarkdownDocumentGenerator };
