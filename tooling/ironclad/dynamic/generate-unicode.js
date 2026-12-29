/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Writes `unicode-data.js`, the tables `unicode.js` maps cases and normalizes
 * with, from what Node.js's own `String.prototype` functions answer:
 *
 *   node tooling/ironclad/dynamic/generate-unicode.js --write
 *
 * Without `--write` it fails when the file is stale. A table is bytes: numbers
 * of seven bits a byte, the lowest first, the high bit set on all but the last.
 */

const fs = require("fs");
const path = require("path");
const prettier = require("prettier");

const TARGET = path.join(__dirname, "unicode-data.js");
const LAST_POINT = 0x10ffff;
const FIRST_HANGUL = 0xac00;
const LAST_HANGUL = 0xd7a3;
const FIRST_MARK = 0x300;
// Two marks of the lowest and the highest class: every other one sorts between.
const LOWEST_MARK = "\u0334";
const HIGHEST_MARK = "\u0345";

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
	 * @returns {string} a string literal of the bytes, one a unit
	 */
	literal() {
		const text = this.bytes
			.map((byte) =>
				byte === 34 || byte === 92
					? `\\${String.fromCharCode(byte)}`
					: byte > 31 && byte < 127
						? String.fromCharCode(byte)
						: `\\x${byte.toString(16).toUpperCase().padStart(2, "0")}`
			)
			.join("");
		return `"${text}"`;
	}
}

/**
 * @param {string} text a string
 * @returns {number[]} its code points
 */
const pointsOf = (text) =>
	Array.from(text, (one) => /** @type {number} */ (one.codePointAt(0)));

/** @type {number[]} */
const points = [];
for (let point = 0; point <= LAST_POINT; point++) {
	if (point < 0xd800 || point > 0xdfff) points.push(point);
}

/**
 * Code points that map to one each: runs at the same distance to what they map to.
 * @param {(text: string) => string} map maps a string's case
 * @returns {{ ranges: ByteWriter, special: ByteWriter }} the runs, then those that map to several
 */
const caseTable = (map) => {
	/** @type {{ first: number, last: number, step: number, distance: number }[]} */
	const runs = [];
	const special = new ByteWriter();
	let lastSpecial = 0;
	// A run does not go on past one that maps to several.
	let isBroken = true;
	for (const point of points) {
		const mapped = pointsOf(map(String.fromCodePoint(point)));
		if (mapped.length > 1) {
			special.number(point - lastSpecial);
			special.number(mapped.length);
			for (const one of mapped) special.number(one);
			lastSpecial = point;
			isBroken = true;
			continue;
		}
		const distance = mapped[0] - point;
		if (distance === 0) continue;
		const run = runs[runs.length - 1];
		if (
			!isBroken &&
			run.distance === distance &&
			(run.step === 0 ? point - run.last <= 2 : point - run.last === run.step)
		) {
			run.step = point - run.last;
			run.last = point;
		} else {
			runs.push({ first: point, last: point, step: 0, distance });
		}
		isBroken = false;
	}
	const ranges = new ByteWriter();
	let last = 0;
	for (const run of runs) {
		// The lowest bit tells whether every second one is meant.
		ranges.number((run.first - last) * 2 + (run.step === 2 ? 1 : 0));
		ranges.number(run.last - run.first);
		ranges.signed(run.distance);
		last = run.last;
	}
	return { ranges, special };
};

/**
 * @param {RegExp} test what a property's code points match
 * @returns {ByteWriter} how many code points in a row lack it, have it, lack it…
 */
const propertyTable = (test) => {
	const writer = new ByteWriter();
	let has = false;
	let from = 0;
	for (const point of points) {
		if (test.test(String.fromCodePoint(point)) === has) continue;
		writer.number(point - from);
		from = point;
		has = !has;
	}
	return writer;
};

/**
 * @param {number} point a code point
 * @returns {string | null} what it canonically decomposes to in one step, `null` for nothing
 */
const stepOf = (point) => {
	const text = String.fromCodePoint(point);
	const full = text.normalize("NFD");
	if (full === text) return null;
	if (text.normalize("NFC") !== text) return full;
	const parts = [...full];
	const last = /** @type {string} */ (parts.pop());
	return parts.join("").normalize("NFC") + last;
};

/**
 * @param {string} text a string
 * @param {Map<number, string>} compatible the mappings to use before the canonical ones
 * @returns {string} it decomposed, its marks not sorted
 */
const decompose = (text, compatible) =>
	Array.from(text, (one) => {
		const point = /** @type {number} */ (one.codePointAt(0));
		const mapped = compatible.get(point) || stepOf(point);
		return mapped === null || mapped === undefined
			? one
			: decompose(mapped, compatible);
	}).join("");

/**
 * @returns {{ canonical: ByteWriter, compatible: ByteWriter }} the decompositions
 */
const decompositionTables = () => {
	const canonical = new ByteWriter();
	const compatible = new ByteWriter();
	/** @type {Map<number, string>} */
	const extra = new Map();
	const own = points.filter(
		(point) => point < FIRST_HANGUL || point > LAST_HANGUL
	);
	const write = (
		/** @type {ByteWriter} */ writer,
		/** @type {{ point: number, first: number }} */ last,
		/** @type {number} */ point,
		/** @type {string} */ mapped,
		/** @type {number} */ flag
	) => {
		const parts = pointsOf(mapped);
		// After a canonical one's first is a mark; the others are mostly letters.
		const second = writer === canonical ? FIRST_MARK : parts[0];
		writer.number(point - last.point);
		writer.number(parts.length * 2 + flag);
		for (const [i, part] of parts.entries()) {
			const before = i === 0 ? last.first : i === 1 ? second : parts[i - 1];
			writer.signed(part - before);
		}
		last.point = point;
		last.first = parts[0];
	};
	const lastCanonical = { point: 0, first: 0 };
	const lastCompatible = { point: 0, first: 0 };
	for (const point of own) {
		const step = stepOf(point);
		if (step === null) continue;
		const text = String.fromCodePoint(point);
		const isComposed = text.normalize("NFC") === text;
		write(canonical, lastCanonical, point, step, isComposed ? 1 : 0);
	}
	// Those without a canonical step first, as the others' parts may have them.
	for (const hasStep of [false, true]) {
		for (const point of own) {
			const text = String.fromCodePoint(point);
			if ((stepOf(point) !== null) !== hasStep) continue;
			const full = text.normalize("NFKD");
			if (decompose(text, extra).normalize("NFD") !== full) {
				extra.set(point, full);
			}
		}
	}
	for (const point of own) {
		const mapped = extra.get(point);
		if (mapped !== undefined) {
			write(compatible, lastCompatible, point, mapped, 0);
		}
	}
	return { canonical, compatible };
};

/**
 * Which marks sort before which, told from how Node.js sorts each pair.
 * @returns {ByteWriter} runs of marks with the same rank, above zero
 */
const markTable = () => {
	const sorts = (/** @type {string} */ first, /** @type {string} */ second) =>
		(first + second).normalize("NFD") !== first + second;
	const marks = points.filter((point) => {
		const text = String.fromCodePoint(point);
		return (
			text.normalize("NFD") === text &&
			(sorts(HIGHEST_MARK, text) || sorts(text, LOWEST_MARK))
		);
	});
	/** @type {string[]} */
	const classes = [];
	for (const point of marks) {
		const text = String.fromCodePoint(point);
		let place = 0;
		while (place < classes.length && sorts(text, classes[place])) place++;
		if (place === classes.length || sorts(classes[place], text)) {
			classes.splice(place, 0, text);
		}
	}
	const writer = new ByteWriter();
	/** @type {{ first: number, last: number, rank: number } | null} */
	let run = null;
	let from = 0;
	const flush = () => {
		if (run === null) return;
		writer.number(run.first - from);
		writer.number(run.last - run.first);
		writer.number(run.rank);
		from = run.last;
	};
	for (const point of marks) {
		const text = String.fromCodePoint(point);
		const rank =
			classes.findIndex((one) => !sorts(one, text) && !sorts(text, one)) + 1;
		if (run !== null && run.rank === rank && run.last === point - 1) {
			run.last = point;
		} else {
			flush();
			run = { first: point, last: point, rank };
		}
	}
	flush();
	return writer;
};

const lower = caseTable((text) => text.toLowerCase());
const upper = caseTable((text) => text.toUpperCase());
const { canonical, compatible } = decompositionTables();

/** @type {[string, string, ByteWriter][]} */
const tables = [
	[
		"CASED",
		"Whether a letter has a case, before and after a final sigma.",
		propertyTable(/\p{Cased}/u)
	],
	[
		"CASE_IGNORABLE",
		"What is skipped looking for such a letter.",
		propertyTable(/\p{Case_Ignorable}/u)
	],
	[
		"LOWER",
		"To lower case: the distance to a run's first code point from the last run's end, twice, plus one when it is every second one; its length less one; how far they map.",
		lower.ranges
	],
	[
		"LOWER_SPECIAL",
		"Those with several: the distance, how many, each one.",
		lower.special
	],
	["UPPER", "To upper case, as `LOWER`.", upper.ranges],
	["UPPER_SPECIAL", "As `LOWER_SPECIAL`.", upper.special],
	[
		"CANONICAL",
		"Canonical decompositions of one step, without Hangul: the distance, twice how many plus one when they compose again, each one's distance.",
		canonical
	],
	[
		"COMPATIBLE",
		"The compatible ones that differ, as `CANONICAL`, in every step.",
		compatible
	],
	[
		"MARKS",
		"Runs of marks by the order they sort in: the distance, the length less one, the rank.",
		markTable()
	]
];

let size = 0;
const code = tables
	.map(([name, about, writer]) => {
		size += writer.bytes.length;
		return `/** ${about} */\nconst ${name} =\n\t${writer.literal()};`;
	})
	.join("\n\n");
const source = `/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/* cspell:disable */

/**
 * Unicode ${process.versions.unicode}'s tables for \`unicode.js\`, written by \`generate-unicode.js\`.
 */

${code}

module.exports = {
${tables
	.map(([name]) => `\t${name}`)
	.sort()
	.join(",\n")}
};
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
			`${tables.map(([name, , { bytes }]) => `${name} ${bytes.length}`).join(", ")}: ${size} bytes`
		);
	} else if (fs.readFileSync(TARGET, "utf8") !== formatted) {
		console.error("dynamic/unicode-data.js needs to be updated");
		process.exitCode = 1;
	}
};

run();
