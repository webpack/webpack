/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/* cspell:ignore Khitan Nushu Tangut */

/**
 * Writes `library/intl-segments-data.js`, the classes of characters
 * `Intl.Segmenter` breaks a text by, from where the one of Node.js breaks:
 *
 *   node tooling/ironclad/dynamic/generate-segments.js --write
 *
 * Without `--write` it fails when the file is stale. A character is of the class
 * whose sample breaks as it does beside all the other samples.
 */

const fs = require("fs");
const path = require("path");
const prettier = require("prettier");

const TARGET = path.join(__dirname, "library/intl-segments-data.js");
const LAST_POINT = 0x10ffff;
const HAN = /\p{Script=Han}/u;
// What ICU breaks into words by a dictionary.
const COMPLEX =
	/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Thai}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}\p{Script=Tangut}\p{Script=Nushu}\p{Script=Khitan_Small_Script}]/u;

/**
 * A kind of segment: a sample of each of its classes, whose place is its number, `0` for all others.
 * @typedef {object} Kind
 * @property {"grapheme" | "word" | "sentence"} granularity the kind
 * @property {[string, string][]} samples the name and a sample of each class
 * @property {string[][]} around what else a character is put between
 */

/** @type {Kind[]} */
const KINDS = [
	{
		granularity: "grapheme",
		samples: [
			["other", "a"],
			["carriage return", "\r"],
			["line feed", "\n"],
			["control", "\u0001"],
			["extend", "\u0300"],
			["joiner", "\u200D"],
			["regional indicator", "\u{1F1E6}"],
			["prepend", "\u0600"],
			["spacing mark", "\u0903"],
			["leading consonant", "\u1100"],
			["vowel", "\u1160"],
			["trailing consonant", "\u11A8"],
			["pictograph", "\u{1F600}"],
			["consonant that joins", "\u0915"],
			["linker", "\u094D"]
		],
		around: [
			["\u{1F600}", "\u200D\u{1F600}"],
			["\u{1F600}\u200D", ""],
			["\u0915\u094D", ""],
			["\u0915", "\u0915"],
			["\u0915\u094D", "\u0915"]
		]
	},
	{
		granularity: "word",
		samples: [
			["other", "\u2010"],
			["carriage return", "\r"],
			["line feed", "\n"],
			["new line", "\v"],
			["extend", "\u0300"],
			["joiner", "\u200D"],
			["regional indicator", "\u{1F1E6}"],
			["katakana", "\u30A2"],
			["Hebrew letter", "\u05D0"],
			["letter", "a"],
			["single quote", "'"],
			["double quote", '"'],
			["middle of numbers and letters", "."],
			["middle of letters", ":"],
			["middle of numbers", ","],
			["digit", "1"],
			["connector", "_"],
			["space", " "],
			["pictograph", "\u{1F600}"]
		],
		around: [
			["a", "a"],
			["1", "1"],
			["\u05D0", "\u05D0"],
			["", '"\u05D0'],
			["", ",1"],
			["", ":a"],
			["\u{1F600}\u200D", ""]
		]
	},
	{
		granularity: "sentence",
		samples: [
			["other", "\u2010"],
			["carriage return", "\r"],
			["line feed", "\n"],
			["separator", "\u0085"],
			["extend", "\u0300"],
			["space", " "],
			["small letter", "a"],
			["capital letter", "A"],
			["letter", "\u05D0"],
			["digit", "1"],
			["full stop", "."],
			["end", "!"],
			["closing", ")"],
			["continuation", ","]
		],
		around: [
			["a. ", "a"],
			["A.", "A"],
			["1.", "1"],
			["a. ", " a"],
			["a.", "A"],
			["a.)", " A"],
			["a. (", "a"],
			["a.", "a"],
			["a! ", " A"],
			["a", " A"],
			["a", "a"]
		]
	}
];

/**
 * @param {number} number an integer, not negative
 * @returns {number[]} it as bytes of seven bits, the lowest first, the high bit set on all but the last
 */
const bytesOf = (number) => {
	/** @type {number[]} */
	const bytes = [];
	let rest = number;
	while (rest > 127) {
		bytes.push((rest & 127) | 128);
		rest >>>= 7;
	}
	bytes.push(rest);
	return bytes;
};

/**
 * @param {Kind} kind a kind of segment
 * @returns {number[]} the runs of its classes: how far from the last one, how long, the class
 */
const tableOf = ({ granularity, samples, around }) => {
	const { Segmenter } =
		/** @type {{ Segmenter: new (locale: string, options: { granularity: string }) => { segment: (text: string) => Iterable<{ index: number, isWordLike?: boolean }> } }} */ (
			/** @type {unknown} */ (Intl)
		);
	const segmenter = new Segmenter("en-US", { granularity });
	const pairs = [
		...samples.flatMap(([, sample]) => [
			[sample, ""],
			["", sample]
		]),
		...around
	];
	const signatureOf = (/** @type {string} */ text) =>
		pairs
			.map(([before, after]) =>
				[...segmenter.segment(before + text + after)]
					.map(({ index, isWordLike }) => {
						const at =
							index > before.length
								? index - text.length - before.length
								: index;
						return `${index > before.length ? "+" : ""}${at}${isWordLike ? "w" : ""}`;
					})
					.join(",")
			)
			.join(";");
	const known = new Map(
		samples.map(([, sample], i) => [signatureOf(sample), i])
	);
	for (const [i, [name, sample]] of samples.entries()) {
		if (known.get(signatureOf(sample)) !== i) {
			throw new Error(`${name} is the same as another class of ${granularity}`);
		}
	}
	/** @type {Map<string, number[]>} */
	const unknown = new Map();
	const numberOf = (/** @type {string} */ wanted) =>
		samples.findIndex(([name]) => name === wanted);
	const classOf = (/** @type {number} */ point) => {
		const text = String.fromCodePoint(point);
		// Composed syllables are found by arithmetic, and those of dictionaries by themselves.
		if (point >= 0xac00 && point <= 0xd7a3) {
			return granularity === "grapheme" ? 0 : numberOf("letter");
		}
		if (
			granularity === "word" &&
			COMPLEX.test(text) &&
			!/\p{M}|\p{Nd}|\p{P}/u.test(text)
		) {
			return samples.length;
		}
		// Which that dictionary joins, too.
		if (granularity === "word" && /[\p{Script=Katakana}\u30FC]/u.test(text)) {
			return numberOf("katakana");
		}
		if (HAN.test(text) && granularity !== "word") {
			return granularity === "grapheme" ? 0 : numberOf("letter");
		}
		if (
			!/\p{Assigned}/u.test(text) &&
			!/\p{Default_Ignorable_Code_Point}|\p{Extended_Pictographic}/u.test(text)
		) {
			return 0;
		}
		if (point >= 0xe000 && point < 0xf900) return 0;
		if (point >= 0xf0000) return 0;
		const signature = signatureOf(text);
		const found = known.get(signature);
		if (found !== undefined) return found;
		// A letter that is a pictograph as well.
		if (granularity === "word" && /\p{L}|\p{So}/u.test(text)) {
			return numberOf("letter");
		}
		const list = unknown.get(signature);
		if (list === undefined) unknown.set(signature, [point]);
		else list.push(point);
		return 0;
	};
	/** @type {number[]} */
	const bytes = [];
	let last = 0;
	let start = 0;
	let current = 0;
	for (let point = 0; point <= LAST_POINT + 1; point++) {
		const next =
			point > LAST_POINT || (point >= 0xd800 && point <= 0xdfff)
				? 0
				: classOf(point);
		if (next === current) continue;
		if (current !== 0) {
			bytes.push(
				...bytesOf(start - last),
				...bytesOf((point - start) * 32 + current)
			);
			last = point;
		}
		start = point;
		current = next;
	}
	for (const [, points] of unknown) {
		console.error(
			granularity,
			points.length,
			points
				.slice(0, 12)
				.map((point) => point.toString(16))
				.join(" ")
		);
	}
	return bytes;
};

const tables = KINDS.map((kind) => ({ ...kind, bytes: tableOf(kind) }));
const literal = (/** @type {number[]} */ bytes) =>
	`"${bytes
		.map((byte) =>
			byte === 34 || byte === 92
				? `\\${String.fromCharCode(byte)}`
				: byte >= 32 && byte < 127
					? String.fromCharCode(byte)
					: `\\x${byte.toString(16).toUpperCase().padStart(2, "0")}`
		)
		.join("")}"`;

const source = `/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/* cspell:disable */

/**
 * The classes of characters \`Intl.Segmenter\` breaks a text by, of Unicode
 * ${process.versions.unicode}, written by \`generate-segments.js\`: runs of how far each starts from
 * the last one's end, and 32 times its length plus its class.
 */

${tables
	.map(
		({ granularity, samples, bytes }) =>
			`/** ${samples.map(([name], i) => `${i} ${name}`).join(", ")}${granularity === "word" ? `, ${samples.length} of a script that needs a dictionary` : ""}. */\nconst ${granularity.toUpperCase()} =\n\t${literal(bytes)};`
	)
	.join("\n\n")}

module.exports = { GRAPHEME, SENTENCE, WORD };
`;

/**
 * Writes the file, or compares it with the one there.
 * @returns {Promise<void>} once done
 */
const run = async () => {
	const config = await prettier.resolveConfig(TARGET);
	const formatted = await prettier.format(source, {
		...config,
		filepath: TARGET
	});
	if (process.argv.includes("--write")) {
		fs.writeFileSync(TARGET, formatted);
		console.log(
			tables
				.map(({ granularity, bytes }) => `${granularity} ${bytes.length}`)
				.join(", ")
		);
	} else if (fs.readFileSync(TARGET, "utf8") !== formatted) {
		console.error("dynamic/library/intl-segments-data.js needs to be updated");
		process.exitCode = 1;
	}
};

run();
