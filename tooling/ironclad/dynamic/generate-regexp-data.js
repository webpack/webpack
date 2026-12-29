/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore casefolded casemapped FAEF Hrkt keycap

/**
 * Writes `regexp-data.js`, the tables `regexps.js` reads `\p{…}` and the `i`
 * flag from, from what Node.js's own regular expressions match:
 *
 *   node tooling/ironclad/dynamic/generate-regexp-data.js --write
 *
 * Without `--write` it fails when the file is stale. A table is bytes: numbers
 * of seven bits a byte, the lowest first, the high bit set on all but the last.
 */

const fs = require("fs");
const path = require("path");
const {
	UNICODE_BINARY_PROPERTIES,
	UNICODE_GENERAL_CATEGORY_VALUES,
	UNICODE_SCRIPT_VALUES
} = require("../../../lib/javascript/data");

const TARGET = path.join(__dirname, "regexp-data.js");
const LAST_POINT = 0x10ffff;
const EDITION = "14";
// The general categories, in the order of their bits in a mask.
const CATEGORIES =
	"Lu Ll Lt Lm Lo Mn Mc Me Nd Nl No Pc Pd Ps Pe Pi Pf Po Sm Sc Sk So Zs Zl Zp Cc Cf Cs Co Cn".split(
		" "
	);
// What a run of a capital and its small letter in turn is written as.
const PAIRS = 30;
const SHORT_RUN = 7;
// The parts of the emoji sequences.
const JOINER = "\u200D";
const EMOJI_STYLE = "\uFE0F";
const KEYCAP = "\u20E3";
const TONES = [..."\u{1F3FB}\u{1F3FC}\u{1F3FD}\u{1F3FE}\u{1F3FF}"];
const BLACK_FLAG = "\u{1F3F4}";
const TAG_END = "\u{E007F}";
// The marks in a sequence's template for any tone, and for another one than that.
const ANY_TONE = "\u{F0000}";
const OTHER_TONE = "\u{F0001}";

/** @typedef {[number, number][]} Ranges */

/**
 * Bytes being written.
 */
class ByteWriter {
	constructor() {
		/** @type {number[]} */
		this.bytes = [];
	}

	/**
	 * @param {number} value an integer, not negative
	 * @returns {void}
	 */
	number(value) {
		let rest = value;
		while (rest > 127) {
			this.bytes.push((rest & 127) | 128);
			rest >>>= 7;
		}
		this.bytes.push(rest);
	}

	/**
	 * @param {number} value an integer, its sign written as the lowest bit
	 * @returns {void}
	 */
	signed(value) {
		this.number(value < 0 ? -value * 2 - 1 : value * 2);
	}

	/**
	 * @param {ByteWriter} other bytes to add, after how many they are
	 * @returns {void}
	 */
	block(other) {
		this.number(other.bytes.length);
		for (const byte of other.bytes) this.bytes.push(byte);
	}

	/**
	 * @returns {string} a string literal of the bytes, one a unit
	 */
	literal() {
		// Prettier writes the quotes that escape fewer.
		const count = (/** @type {number} */ quote) =>
			this.bytes.filter((byte) => byte === quote).length;
		const quote = count(34) > count(39) ? 39 : 34;
		const text = Array.from(this.bytes, (byte) =>
			byte === quote || byte === 92
				? `\\${String.fromCharCode(byte)}`
				: byte > 31 && byte < 127
					? String.fromCharCode(byte)
					: `\\x${byte.toString(16).toUpperCase().padStart(2, "0")}`
		).join("");
		const mark = String.fromCharCode(quote);
		return mark + text + mark;
	}
}

/**
 * @param {number} first a code point
 * @param {number} last another, not before it
 * @returns {string} a string of them all
 */
const textOfRange = (first, last) => {
	let text = "";
	for (let point = first; point <= last; point++) {
		text += String.fromCodePoint(point);
	}
	return text;
};

// Every code point, in parts where no two surrogates make a pair.
/** @type {[number, string][]} */
const PARTS = [
	[0, textOfRange(0, 0xd7ff)],
	[0xd800, textOfRange(0xd800, 0xdbff)],
	[0xdc00, textOfRange(0xdc00, 0xdfff)],
	[0xe000, textOfRange(0xe000, 0xffff)],
	[0x10000, textOfRange(0x10000, LAST_POINT)]
];

/**
 * @param {string} escape what is between the braces of `\p{…}`
 * @returns {Ranges} the code points it matches
 */
const rangesOf = (escape) => {
	/** @type {Ranges} */
	const ranges = [];
	// A script in the specification that has no code points, which V8 leaves out.
	if (/[=](?:Hrkt|Katakana_Or_Hiragana)$/.test(escape)) return ranges;
	const runs = new RegExp(`\\p{${escape}}+`, "gu");
	for (const [start, text] of PARTS) {
		const width = start === 0x10000 ? 2 : 1;
		for (const match of text.matchAll(runs)) {
			const first = start + match.index / width;
			const last = first + match[0].length / width - 1;
			const previous = ranges[ranges.length - 1];
			if (previous !== undefined && previous[1] === first - 1) {
				previous[1] = last;
			} else {
				ranges.push([first, last]);
			}
		}
	}
	return ranges;
};

/**
 * @param {string} names names of properties or values, two of the same one each
 * @param {string} prefix what comes before the name in `\p{…}`
 * @returns {{ names: string[], ranges: Ranges }[]} each one, with its names
 */
const groupNames = (names, prefix) => {
	/** @type {Map<string, { names: string[], ranges: Ranges }>} */
	const groups = new Map();
	for (const name of new Set(names.split(" "))) {
		const ranges = rangesOf(prefix + name);
		const key = ranges.join(" ");
		const group = groups.get(key);
		if (group === undefined) groups.set(key, { names: [name], ranges });
		else group.names.push(name);
	}
	return [...groups.values()];
};

/**
 * @param {{ names: string[] }[]} groups what is named
 * @returns {string} a string literal: each one's names between commas, a semicolon after them
 */
const namesLiteral = (groups) =>
	JSON.stringify(groups.map(({ names }) => `${names.join(",")};`).join(""));

/**
 * @param {Ranges[]} partition sets no two of which share a code point, together all of them
 * @returns {{ index: number, length: number }[]} the runs of each set, in order
 */
const runsOf = (partition) => {
	/** @type {{ first: number, index: number, length: number }[]} */
	const runs = [];
	for (const [index, ranges] of partition.entries()) {
		for (const [first, last] of ranges) {
			runs.push({ first, index, length: last - first + 1 });
		}
	}
	return runs.sort((a, b) => a.first - b.first);
};

const categories = CATEGORIES.map((name) => rangesOf(name));

/**
 * Runs of code points of one category: its index and, up to seven, the run's
 * length less one in a byte; a longer one's follows it.
 * @returns {ByteWriter} the table
 */
const categoryTable = () => {
	const writer = new ByteWriter();
	const write = (/** @type {number} */ index, /** @type {number} */ length) => {
		const short = Math.min(length - 1, SHORT_RUN);
		writer.bytes.push(index * 8 + short);
		if (short === SHORT_RUN) writer.number(length - 1 - SHORT_RUN);
	};
	const runs = runsOf(categories);
	for (let i = 0; i < runs.length; i++) {
		let pairs = 0;
		while (
			i + pairs * 2 + 1 < runs.length &&
			runs[i + pairs * 2].index === 0 &&
			runs[i + pairs * 2].length === 1 &&
			runs[i + pairs * 2 + 1].index === 1 &&
			runs[i + pairs * 2 + 1].length === 1
		) {
			pairs++;
		}
		if (pairs > 1) {
			write(PAIRS, pairs);
			i += pairs * 2 - 1;
		} else {
			write(runs[i].index, runs[i].length);
		}
	}
	return writer;
};

/**
 * @param {string} name a category or a group of them
 * @returns {number} the bits of those it holds
 */
const maskOf = (name) => {
	const test = new RegExp(`\\p{${name}}`, "u");
	let mask = 0;
	for (const [bit, ranges] of categories.entries()) {
		if (test.test(String.fromCodePoint(ranges[0][0]))) mask |= 1 << bit;
	}
	return mask;
};

/**
 * @param {Ranges} ranges a set
 * @returns {number[]} where membership changes, `0` before the first
 */
const edgesOf = (ranges) =>
	ranges.flatMap(([first, last]) => [first, last + 1]);

/**
 * @param {number[]} left a set's edges
 * @param {number[]} right another's
 * @returns {number[]} those of what is in one of them only
 */
const difference = (left, right) => {
	/** @type {number[]} */
	const edges = [];
	let i = 0;
	let j = 0;
	while (i < left.length || j < right.length) {
		const one = i < left.length ? left[i] : Infinity;
		const other = j < right.length ? right[j] : Infinity;
		if (one === other) {
			i++;
			j++;
		} else if (one < other) {
			edges.push(one);
			i++;
		} else {
			edges.push(other);
			j++;
		}
	}
	return edges;
};

/**
 * @param {number[]} edges a set's edges
 * @returns {ByteWriter} the distance of each to the last
 */
const writeEdges = (edges) => {
	const writer = new ByteWriter();
	let last = 0;
	for (const edge of edges) {
		writer.number(edge - last);
		last = edge;
	}
	return writer;
};

/**
 * Each set as what it differs in from the categories, and perhaps an earlier
 * set, that are the closest to it.
 * @param {Ranges[]} sets the sets
 * @returns {ByteWriter} each one's length in bytes, its categories, its earlier set from one, `0` for none, and its edges
 */
const propertyTable = (sets) => {
	const writer = new ByteWriter();
	const categoryEdges = categories.map(edgesOf);
	const edges = sets.map(edgesOf);
	for (const [index, own] of edges.entries()) {
		/** @type {ByteWriter | undefined} */
		let best;
		for (let base = 0; base <= index; base++) {
			let rest = base === 0 ? own : difference(own, edges[base - 1]);
			let mask = 0;
			let size = writeEdges(rest).bytes.length;
			for (let isBetter = true; isBetter;) {
				isBetter = false;
				for (const [bit, category] of categoryEdges.entries()) {
					const other = difference(rest, category);
					const length = writeEdges(other).bytes.length;
					if (length < size) {
						size = length;
						rest = other;
						mask ^= 1 << bit;
						isBetter = true;
					}
				}
			}
			const entry = new ByteWriter();
			entry.number(mask);
			entry.number(base);
			for (const byte of writeEdges(rest).bytes) entry.bytes.push(byte);
			if (best === undefined || entry.bytes.length < best.bytes.length) {
				best = entry;
			}
		}
		writer.block(/** @type {ByteWriter} */ (best));
	}
	return writer;
};

/**
 * @param {{ names: string[], ranges: Ranges }[]} scripts the scripts
 * @returns {{ runs: ByteWriter, shared: ByteWriter }} the runs of each script, and the code points several scripts use
 */
const scriptTables = (scripts) => {
	const runs = new ByteWriter();
	for (const { index, length } of runsOf(scripts.map(({ ranges }) => ranges))) {
		runs.number(index);
		runs.number(length - 1);
	}
	const owners = new Int32Array(LAST_POINT + 1);
	/** @type {string[]} */
	const users = Array.from({ length: LAST_POINT + 1 }, () => "");
	for (const [index, { names, ranges }] of scripts.entries()) {
		for (const [first, last] of ranges) owners.fill(index, first, last + 1);
		for (const [first, last] of rangesOf(`Script_Extensions=${names[0]}`)) {
			for (let point = first; point <= last; point++) {
				users[point] += `${users[point] === "" ? "" : ","}${index}`;
			}
		}
	}
	/** @type {string[]} */
	const lists = [];
	const shared = new ByteWriter();
	const places = new ByteWriter();
	let end = 0;
	for (let point = 0; point <= LAST_POINT; point++) {
		const list = users[point];
		const isOwn = (/** @type {number} */ other) =>
			users[other] === String(owners[other]);
		if (isOwn(point)) continue;
		let last = point;
		while (last < LAST_POINT && users[last + 1] === list && !isOwn(last + 1)) {
			last++;
		}
		let index = lists.indexOf(list);
		if (index === -1) index = lists.push(list) - 1;
		places.number(point - end);
		places.number(last - point);
		places.number(index);
		end = last;
		point = last;
	}
	shared.number(lists.length);
	for (const list of lists) {
		const own = list.split(",");
		shared.number(own.length);
		for (const index of own) shared.number(Number(index));
	}
	for (const byte of places.bytes) shared.bytes.push(byte);
	return { runs, shared };
};

/**
 * What the `i` and `u` flags together take for one: each code point's lowest
 * equal, or the one most others map to.
 * @returns {ByteWriter} runs as `LOWER` of `unicode-data.js` has them
 */
const foldTable = () => {
	const letters = Array.from(
		`${PARTS[0][1]}${PARTS[3][1]}${PARTS[4][1]}`.matchAll(
			/[\p{Changes_When_Casemapped}\p{Changes_When_Casefolded}\p{Lowercase}\p{Uppercase}]/gu
		),
		([one]) => one
	);
	const text = letters.join("");
	/** @type {{ first: number, last: number, step: number, distance: number }[]} */
	const runs = [];
	for (const one of letters) {
		const equal = Array.from(
			text.matchAll(new RegExp(one, "giu")),
			([other]) => /** @type {number} */ (other.codePointAt(0))
		);
		if (equal.length < 2) continue;
		const point = /** @type {number} */ (one.codePointAt(0));
		// The small letter of ASCII or, past it, the one the others lower to.
		const lower = equal.map(
			(other) =>
				/** @type {number} */ (
					String.fromCodePoint(other).toLowerCase().codePointAt(0)
				)
		);
		const to = Math.min(...lower.filter((other) => equal.includes(other)));
		const distance = to - point;
		if (distance === 0) continue;
		const run = runs[runs.length - 1];
		if (
			run !== undefined &&
			run.distance === distance &&
			(run.step === 0 ? point - run.last <= 2 : point - run.last === run.step)
		) {
			run.step = point - run.last;
			run.last = point;
		} else {
			runs.push({ first: point, last: point, step: 0, distance });
		}
	}
	const writer = new ByteWriter();
	let last = 0;
	for (const run of runs) {
		writer.number((run.first - last) * 2 + (run.step === 2 ? 1 : 0));
		writer.number(run.last - run.first);
		writer.signed(run.distance);
		last = run.last;
	}
	return writer;
};

/**
 * @param {string} name a property of strings
 * @param {Iterable<string>} candidates strings that may have it
 * @returns {string[]} those that do
 */
const keepStrings = (name, candidates) => {
	const test = new RegExp(`^\\p{${name}}$`, "v");
	return [...new Set(candidates)].filter((text) => test.test(text));
};

/**
 * Every string of two parts or more joined by zero-width joiners: pairs of any
 * emoji first, then those and a sign, then those that people make.
 * @param {string[]} singles emoji of one code point
 * @param {string[]} toned those with a tone
 * @returns {string[]} the sequences
 */
const joinedSequences = (singles, toned) => {
	const name = "RGI_Emoji_ZWJ_Sequence";
	const styled = singles.map((one) => one + EMOJI_STYLE);
	const parts = [...singles, ...styled, ...toned];
	/** @type {string[]} */
	const found = [];
	const test = new RegExp(`^\\p{${name}}$`, "v");
	for (const first of parts) {
		for (const second of parts) {
			const text = first + JOINER + second;
			if (test.test(text)) found.push(text);
		}
	}
	const used = new Set(found.flatMap((text) => text.split(JOINER)));
	const people = [...used].filter((one) =>
		/^[\u{1F466}-\u{1F469}\u{1F9D1}\u{1F9D2}]/u.test(one)
	);
	const between = [
		`\u2764${EMOJI_STYLE}`,
		"\u{1F48B}",
		"\u{1F91D}",
		"\u{1F430}",
		"\u{1FAEF}"
	];
	const words = new Set([...people, ...between]);
	const longer = found.flatMap((text) =>
		styled.map((third) => text + JOINER + third)
	);
	for (const first of people) {
		for (const second of words) {
			for (const third of words) {
				const text = [first, second, third].join(JOINER);
				if (test.test(text)) longer.push(text);
				if (/\p{EMod}/u.test(second + third) && second !== between[0]) continue;
				for (const fourth of people) {
					longer.push(text + JOINER + fourth);
				}
			}
		}
	}
	return [...new Set([...found, ...keepStrings(name, longer)])];
};

/**
 * Writes strings by templates in which a mark stands for each tone.
 * @param {string[]} strings the strings
 * @returns {string[]} the templates, sorted
 */
const templatesOf = (strings) => {
	/** @type {Map<string, string[]>} */
	const groups = new Map();
	for (const text of strings) {
		const key = text.replace(/\p{EMod}/gu, ANY_TONE);
		const group = groups.get(key);
		if (group === undefined) groups.set(key, [text]);
		else group.push(text);
	}
	/** @type {string[]} */
	const templates = [];
	for (const [key, group] of groups) {
		const count = key.split(ANY_TONE).length - 1;
		if (group.length === TONES.length ** count) {
			templates.push(key);
			continue;
		}
		const last = key.lastIndexOf(ANY_TONE);
		if (count === 2 && group.length === TONES.length * (TONES.length - 1)) {
			templates.push(
				key.slice(0, last) + OTHER_TONE + key.slice(last + ANY_TONE.length)
			);
			continue;
		}
		throw new Error(`no template for ${group.length} of ${key}`);
	}
	return templates.sort();
};

/**
 * The emoji sequences: the letters they are made of, then each property's
 * templates, a number of letters shared with the one before, how many more,
 * and those by their place among the letters.
 * @returns {{ table: ByteWriter, counts: Record<string, number> }} the table, and how many strings each property has
 */
const sequenceTable = () => {
	const emoji = Array.from(
		`${PARTS[0][1]}${PARTS[3][1]}${PARTS[4][1]}`.matchAll(/\p{Emoji}/gu),
		([one]) => one
	);
	const toned = emoji
		.filter((one) => /\p{EBase}/u.test(one))
		.flatMap((one) => TONES.map((tone) => one + tone));
	const indicators = [...textOfRange(0x1f1e6, 0x1f1ff)];
	const tags = [...textOfRange(0xe0061, 0xe007a)];
	/** @type {string[]} */
	const regions = [];
	for (const first of tags) {
		for (const second of tags) {
			for (const third of tags) {
				regions.push(
					`${BLACK_FLAG}\u{E0067}\u{E0062}${first}${second}${third}${TAG_END}`
				);
			}
		}
	}
	/** @type {[string, string[]][]} */
	const sets = [
		[
			"Emoji_Keycap_Sequence",
			Array.from("0123456789#*", (one) => one + EMOJI_STYLE + KEYCAP)
		],
		["RGI_Emoji_Modifier_Sequence", toned],
		[
			"RGI_Emoji_Flag_Sequence",
			indicators.flatMap((one) => indicators.map((other) => one + other))
		],
		["RGI_Emoji_Tag_Sequence", regions],
		["Basic_Emoji", emoji.map((one) => one + EMOJI_STYLE)],
		["RGI_Emoji_ZWJ_Sequence", joinedSequences(emoji, toned)]
	];
	/** @type {string[][]} */
	const templates = [];
	/** @type {Record<string, number>} */
	const counts = {};
	const frequencies = new Map();
	for (const [name, candidates] of sets) {
		const strings = keepStrings(name, candidates);
		counts[name] = strings.length;
		templates.push(templatesOf(strings));
		for (const one of templates[templates.length - 1].join("")) {
			frequencies.set(one, (frequencies.get(one) || 0) + 1);
		}
	}
	const everything = templates.flat();
	// The letters several templates have, most frequent first, take a byte.
	const letters = [...frequencies].sort(([, a], [, b]) => b - a);
	const table = new ByteWriter();
	const common = letters
		.slice(0, 96)
		.map(([one]) => /** @type {number} */ (one.codePointAt(0)))
		.sort((a, b) => a - b);
	table.number(common.length);
	let last = 0;
	for (const point of common) {
		table.number(point - last);
		last = point;
	}
	for (const list of templates) {
		table.number(list.length);
		/** @type {string[]} */
		let previous = [];
		let first = 0;
		for (const template of list) {
			const own = [...template];
			let shared = 0;
			while (
				shared < own.length &&
				shared < previous.length &&
				own[shared] === previous[shared]
			) {
				shared++;
			}
			table.number(shared * 16 + own.length - shared);
			for (const one of own.slice(shared)) {
				const point = /** @type {number} */ (one.codePointAt(0));
				const place = common.indexOf(point);
				if (place !== -1) {
					table.number(place * 2);
				} else {
					// Most are a little past the last one written so.
					const distance = point - first;
					table.number(
						(distance < 0 ? -distance * 2 - 1 : distance * 2) * 2 + 1
					);
					first = point;
				}
			}
			previous = own;
		}
	}
	return { table, counts: { ...counts, templates: everything.length } };
};

const values = groupNames(UNICODE_GENERAL_CATEGORY_VALUES, "");
const scripts = groupNames(UNICODE_SCRIPT_VALUES[EDITION], "Script=");
scripts.sort((a, b) => b.ranges.length - a.ranges.length);
const properties = groupNames(UNICODE_BINARY_PROPERTIES[EDITION], "");
const { runs: scriptRuns, shared } = scriptTables(scripts);
const { table: sequences, counts } = sequenceTable();

const masks = new ByteWriter();
for (const { names } of values) masks.number(maskOf(names[0]));

/** @type {[string, string, string, number][]} */
const tables = [
	[
		"CATEGORY_NAMES",
		"The names of the general categories, in the order of `CATEGORY_MASKS`.",
		namesLiteral(values),
		0
	],
	[
		"CATEGORY_MASKS",
		"Which categories of `CATEGORIES` each of those names holds, a bit each.",
		masks.literal(),
		masks.bytes.length
	],
	["SCRIPT_NAMES", "The names of the scripts.", namesLiteral(scripts), 0],
	[
		"PROPERTY_NAMES",
		"The names of the binary properties.",
		namesLiteral(properties),
		0
	],
	[
		"STRING_PROPERTY_NAMES",
		"The properties of strings, but the one of them all.",
		JSON.stringify(`${Object.keys(counts).slice(0, -1).join(";")};`),
		0
	]
];
for (const [
	name,
	about,
	writer
] of /** @type {[string, string, ByteWriter][]} */ ([
	[
		"CATEGORIES",
		`Runs of code points of one category: eight times the category, plus the length less one up to seven, what is past that following. Category ${PAIRS} is capitals and small letters in turn, by pairs.`,
		categoryTable()
	],
	[
		"SCRIPTS",
		"Runs of code points of one script: the script, the length less one.",
		scriptRuns
	],
	[
		"SHARED_SCRIPTS",
		"Lists of scripts, how many first; then what several or other scripts use: the distance to the last run's end, the length less one, the list.",
		shared
	],
	[
		"PROPERTIES",
		"Each binary property: how many bytes it takes, the categories it is close to, one more than the property it is close to, then where it differs from both.",
		propertyTable(properties.map(({ ranges }) => ranges))
	],
	[
		"FOLDS",
		"What the `i` and `u` flags take each letter for, as `LOWER` of `unicode-data.js`.",
		foldTable()
	],
	[
		"SEQUENCES",
		"The emoji sequences: the letters used most; then for each property its strings: how many letters it shares with the one before, sixteen times, plus how many more, and those: twice a letter's place, or a distance with its sign, twice, plus one.",
		sequences
	]
])) {
	tables.push([name, about, writer.literal(), writer.bytes.length]);
}

const code = tables
	.map(
		([name, about, literal]) =>
			`/** ${about} */\nconst ${name} =\n\t${literal};`
	)
	.join("\n\n");
const source = `/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/* cspell:disable */

/**
 * Unicode ${process.versions.unicode}'s tables for \`regexps.js\`, written by \`generate-regexp-data.js\`.
 */

${code}

module.exports = {
${tables
	.map(([name]) => `\t${name}`)
	.sort()
	.join(",\n")}
};
`;

if (process.argv.includes("--write")) {
	fs.writeFileSync(TARGET, source);
	let size = 0;
	for (const [name, , literal, bytes] of tables) {
		const own = bytes || literal.length - 2;
		size += own;
		console.log(`${name}: ${own} bytes`);
	}
	console.log(
		`${size} bytes`,
		counts,
		values.length,
		scripts.length,
		properties.length
	);
} else if (fs.readFileSync(TARGET, "utf8") !== source) {
	console.error("dynamic/regexp-data.js needs to be updated");
	process.exitCode = 1;
}
