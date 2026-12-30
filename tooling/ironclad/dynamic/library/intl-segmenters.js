/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Intl.Segmenter`, by the rules of Unicode's text segmentation. A script whose
 * words only a dictionary tells apart is broken into characters.
 */

const { CONFIGURABLE, defineMethods, defineValue } = require("./define");
const { TypeError } = require("./errors");
const {
	CLASS_SEGMENTER,
	CLASS_SEGMENTS,
	CLASS_SEGMENT_ITERATOR,
	checkNew,
	dataIn,
	defineClass,
	makeObject
} = require("./intl-objects");
const { GRAPHEME, SENTENCE, WORD } = require("./intl-segments-data");
const {
	canonicalizeList,
	readMatcher,
	requireOptions,
	resolveLocale,
	textOption
} = require("./intl-tags");
const { iteratorPrototype } = require("./iterators");

/**
 * A table of classes, read.
 * @typedef {object} ClassTable
 * @property {number[]} starts the first code point of each run, in order
 * @property {number[]} ends the one after its last
 * @property {number[]} classes its class
 */

/** @type {(ClassTable | undefined)[]} */
const tables = [undefined, undefined, undefined];

/**
 * @param {string} text a table of `intl-segments-data.js`
 * @returns {ClassTable} it, read
 */
const readTable = (text) => {
	/** @type {ClassTable} */
	const table = { starts: [], ends: [], classes: [] };
	let at = 0;
	const next = () => {
		let number = 0;
		let scale = 1;
		for (;;) {
			const byte = runtime.unitAt(text, at++);
			number += (byte % 128) * scale;
			if (byte < 128) return number;
			scale *= 128;
		}
	};
	let end = 0;
	while (at < text.length) {
		const start = end + next();
		const run = next();
		end = start + runtime.floor(run / 32);
		runtime.push(table.starts, start);
		runtime.push(table.ends, end);
		runtime.push(table.classes, run % 32);
	}
	return table;
};

/**
 * @param {number} kind the place of a table: `0` graphemes, `1` words, `2` sentences
 * @param {number} point a code point
 * @returns {number} its class
 */
const classOf = (kind, point) => {
	let table = tables[kind];
	if (table === undefined) {
		table = readTable(kind === 0 ? GRAPHEME : kind === 1 ? WORD : SENTENCE);
		tables[kind] = table;
	}
	const { starts, ends, classes } = table;
	let low = 0;
	let high = starts.length;
	while (low < high) {
		const middle = (low + high) >> 1;
		if (starts[middle] <= point) low = middle + 1;
		else high = middle;
	}
	return low > 0 && point < ends[low - 1] ? classes[low - 1] : 0;
};

/**
 * The next code point of a text.
 * @typedef {object} Peeked
 * @property {number} type its class, `-1` at the end
 * @property {number} end the place after it
 * @property {number} point the code point
 */

/**
 * @param {number} kind the place of a table
 * @param {string} text a text
 * @param {number} at a place in it
 * @returns {Peeked} what is there
 */
const peek = (kind, text, at) => {
	if (at >= text.length) return { type: -1, end: at, point: 0 };
	const point = runtime.pointAt(text, at);
	return {
		type: classOf(kind, point),
		end: at + (point > 65535 ? 2 : 1),
		point
	};
};

// The classes of graphemes, as `intl-segments-data.js` numbers them.
const RETURN = 1;
const FEED = 2;
const CONTROL = 3;
const EXTEND = 4;
const JOINER = 5;
const REGION = 6;
const PREPEND = 7;
const SPACING = 8;
const LEADING = 9;
const VOWEL = 10;
const TRAILING = 11;
const PICTOGRAPH = 12;
const CONSONANT = 13;
const LINKER = 14;

/**
 * @param {string} text a text
 * @param {number} from where a grapheme starts
 * @returns {number} where it ends
 */
const endOfGrapheme = (text, from) => {
	let last = peek(0, text, from);
	if (last.type === RETURN) {
		const next = peek(0, text, last.end);
		return next.type === FEED ? next.end : last.end;
	}
	if (last.type === FEED || last.type === CONTROL) return last.end;
	/**
	 * @param {Peeked} character a character
	 * @returns {number} its class, that of a composed syllable the one it ends with
	 */
	const endOf = ({ type, point }) =>
		type === 0 && point >= 44032 && point <= 55203
			? (point - 44032) % 28 === 0
				? VOWEL
				: TRAILING
			: type;
	let regions = last.type === REGION ? 1 : 0;
	let isPictograph = last.type === PICTOGRAPH;
	// A consonant, then whether a linker followed it.
	let isConsonant = last.type === CONSONANT;
	let isLinked = false;
	for (;;) {
		const next = peek(0, text, last.end);
		const { type } = next;
		if (type === -1) return last.end;
		if (type === RETURN || type === FEED || type === CONTROL) return last.end;
		const before = endOf(last);
		const isSyllable = type === 0 && next.point >= 44032 && next.point <= 55203;
		const isJoined =
			type === EXTEND ||
			type === JOINER ||
			type === SPACING ||
			type === LINKER ||
			before === PREPEND ||
			(before === LEADING &&
				(type === LEADING || type === VOWEL || isSyllable)) ||
			(before === VOWEL && (type === VOWEL || type === TRAILING)) ||
			(before === TRAILING && type === TRAILING) ||
			(isPictograph && last.type === JOINER && type === PICTOGRAPH) ||
			(type === REGION && regions % 2 === 1 && last.type === REGION) ||
			(isLinked && type === CONSONANT);
		if (!isJoined) return last.end;
		if (type === REGION) regions++;
		if (type === PICTOGRAPH) {
			isPictograph = true;
		} else if (type !== EXTEND && type !== JOINER && type !== LINKER) {
			isPictograph = false;
		}
		if (type === CONSONANT) {
			isConsonant = true;
			isLinked = false;
		} else if (type === LINKER) {
			isLinked = isConsonant;
		} else if (type !== EXTEND && type !== JOINER) {
			isConsonant = false;
			isLinked = false;
		}
		last = next;
	}
};

// The classes of words; the first three are those of graphemes.
const NEW_LINE = 3;
const WORD_REGION = 6;
const KATAKANA = 7;
const HEBREW = 8;
const LETTER = 9;
const SINGLE_QUOTE = 10;
const DOUBLE_QUOTE = 11;
const MIDDLE = 12;
const MIDDLE_OF_LETTERS = 13;
const MIDDLE_OF_NUMBERS = 14;
const DIGIT = 15;
const CONNECTOR = 16;
const SPACE = 17;
const WORD_PICTOGRAPH = 18;
const COMPLEX = 19;

/**
 * @param {string} text a text
 * @param {number} from where a word starts
 * @returns {{ end: number, isWordLike: boolean }} where it ends, and whether it is one, not what is between them
 */
const endOfWord = (text, from) => {
	const first = peek(1, text, from);
	let { end } = first;
	if (first.type === RETURN) {
		const next = peek(1, text, end);
		return { end: next.type === FEED ? next.end : end, isWordLike: false };
	}
	if (first.type === FEED || first.type === NEW_LINE) {
		return { end, isWordLike: false };
	}
	// The class before, and that without marks and joiners.
	let raw = first.type;
	let last = first.type;
	let regions = last === WORD_REGION ? 1 : 0;
	const isWord = (/** @type {number} */ type) =>
		type === LETTER ||
		type === HEBREW ||
		type === DIGIT ||
		type === KATAKANA ||
		type === COMPLEX;
	let isWordLike = isWord(last);
	const isLetter = (/** @type {number} */ type) =>
		type === LETTER || type === HEBREW;
	/**
	 * @param {number} at a place
	 * @returns {Peeked} what is there past marks and joiners
	 */
	const peekPast = (at) => {
		let found = peek(1, text, at);
		while (found.type === EXTEND || found.type === JOINER) {
			found = peek(1, text, found.end);
		}
		return found;
	};
	for (;;) {
		const next = peek(1, text, end);
		const { type } = next;
		if (type === EXTEND || type === JOINER) {
			({ end } = next);
			raw = type;
			continue;
		}
		if (
			(raw === JOINER && type === WORD_PICTOGRAPH) ||
			(raw === SPACE && type === SPACE) ||
			(isLetter(last) && (isLetter(type) || type === DIGIT)) ||
			(last === DIGIT && (type === DIGIT || isLetter(type))) ||
			(last === KATAKANA && type === KATAKANA) ||
			(type === CONNECTOR &&
				(isLetter(last) ||
					last === DIGIT ||
					last === KATAKANA ||
					last === CONNECTOR)) ||
			(last === CONNECTOR &&
				(isLetter(type) || type === DIGIT || type === KATAKANA)) ||
			(type === WORD_REGION && last === WORD_REGION && regions % 2 === 1)
		) {
			if (type === WORD_REGION) regions++;
			({ end } = next);
			raw = type;
			last = type;
			if (isWord(type) || type === CONNECTOR) isWordLike = true;
			continue;
		}
		const isAny = type === MIDDLE || type === SINGLE_QUOTE;
		if (
			(isLetter(last) && (isAny || type === MIDDLE_OF_LETTERS)) ||
			(last === DIGIT && (isAny || type === MIDDLE_OF_NUMBERS)) ||
			(last === HEBREW && type === DOUBLE_QUOTE)
		) {
			const after = peekPast(next.end);
			if (
				type === DOUBLE_QUOTE
					? after.type === HEBREW
					: last === DIGIT
						? after.type === DIGIT
						: isLetter(after.type)
			) {
				({ end } = after);
				raw = after.type;
				last = after.type;
				continue;
			}
			if (last === HEBREW && type === SINGLE_QUOTE) {
				({ end } = next);
				raw = type;
				last = type;
				continue;
			}
		}
		return { end, isWordLike };
	}
};

// The classes of sentences.
const SEPARATOR = 3;
const BLANK = 5;
const SMALL = 6;
const CAPITAL = 7;
const PLAIN_LETTER = 8;
const NUMBER = 9;
const FULL_STOP = 10;
const END = 11;
const CLOSING = 12;
const CONTINUATION = 13;

/**
 * @param {number} type a class of sentences
 * @returns {boolean} whether it ends a paragraph
 */
const endsParagraph = (type) =>
	type === RETURN || type === FEED || type === SEPARATOR;

/**
 * @param {string} text a text
 * @param {number} from where a sentence starts
 * @returns {number} where it ends
 */
const endOfSentence = (text, from) => {
	let at = from;
	let last = -1;
	/**
	 * @param {number} place a place
	 * @returns {number} the place past the marks there
	 */
	const skipMarks = (place) => {
		let end = place;
		for (;;) {
			const mark = peek(2, text, end);
			if (mark.type !== EXTEND) return end;
			({ end } = mark);
		}
	};
	for (;;) {
		const next = peek(2, text, at);
		const { type } = next;
		if (type === -1) return at;
		at = next.end;
		if (endsParagraph(type)) {
			const after = peek(2, text, at);
			return type === RETURN && after.type === FEED ? after.end : at;
		}
		if (type === EXTEND) continue;
		if (type !== FULL_STOP && type !== END) {
			last = type;
			continue;
		}
		at = skipMarks(at);
		let after = peek(2, text, at);
		if (
			type === FULL_STOP &&
			(after.type === NUMBER ||
				(after.type === CAPITAL && (last === CAPITAL || last === SMALL)))
		) {
			last = type;
			continue;
		}
		last = type;
		while (after.type === CLOSING) {
			at = skipMarks(after.end);
			after = peek(2, text, at);
		}
		while (after.type === BLANK) {
			at = skipMarks(after.end);
			after = peek(2, text, at);
		}
		if (after.type === -1) return at;
		if (endsParagraph(after.type)) continue;
		if (
			after.type === CONTINUATION ||
			after.type === FULL_STOP ||
			after.type === END
		) {
			continue;
		}
		if (type === FULL_STOP) {
			// A small letter that comes next, whatever signs are before it, goes on.
			let ahead = after;
			while (
				ahead.type !== -1 &&
				ahead.type !== PLAIN_LETTER &&
				ahead.type !== CAPITAL &&
				ahead.type !== SMALL &&
				!endsParagraph(ahead.type) &&
				ahead.type !== FULL_STOP &&
				ahead.type !== END
			) {
				ahead = peek(2, text, ahead.end);
			}
			if (ahead.type === SMALL) continue;
		}
		return at;
	}
};

/**
 * What an `Intl.Segmenter` is.
 * @typedef {object} SegmenterData
 * @property {string} locale the locale
 * @property {string} granularity `grapheme`, `word` or `sentence`
 */

/**
 * `CreateSegmentDataObject`.
 * @param {string} granularity the kind of segment
 * @param {string} text the text
 * @param {number} from where it starts
 * @returns {{ made: object, end: number }} the object of the segment there, and where it ends
 */
const segmentAt = (granularity, text, from) => {
	let isWordLike;
	let end;
	if (granularity === "word") ({ end, isWordLike } = endOfWord(text, from));
	else if (granularity === "grapheme") end = endOfGrapheme(text, from);
	else end = endOfSentence(text, from);
	const segment = runtime.sliceText(text, from, end);
	return {
		made:
			isWordLike === undefined
				? { segment, index: from, input: text }
				: { segment, index: from, input: text, isWordLike },
		end
	};
};

const segmentsPrototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
const segmentIteratorPrototype = runtime.newObject(iteratorPrototype, 0);

const prototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.SEGMENTER_PROTOTYPE(prototype);
const SegmenterClass = defineClass(
	CLASS_SEGMENTER,
	0,
	function (locales = undefined, options = undefined) {
		checkNew(new.target, CLASS_SEGMENTER);
		const made = makeObject(CLASS_SEGMENTER, undefined, new.target);
		const requested = canonicalizeList(locales);
		const given = requireOptions(options);
		readMatcher(given);
		const { locale } = resolveLocale(requested, []);
		const granularity = textOption(
			given,
			"granularity",
			["grapheme", "word", "sentence"],
			"grapheme"
		);
		runtime.setData(made, { locale, granularity });
		return made;
	},
	prototype
);
defineMethods(prototype, {
	resolvedOptions() {
		const { locale, granularity } = dataIn(this, CLASS_SEGMENTER);
		return { locale, granularity };
	},
	segment(string) {
		const { granularity } = dataIn(this, CLASS_SEGMENTER);
		const text = runtime.toText(string);
		const made = runtime.newObject(segmentsPrototype, CLASS_SEGMENTS);
		runtime.setData(made, { granularity, text });
		return made;
	}
});

const segmentsMethods = {
	containing(index) {
		const { granularity, text } = dataIn(this, CLASS_SEGMENTS);
		const at = runtime.toInteger(index);
		if (at < 0 || at >= text.length) return undefined;
		let from = 0;
		for (;;) {
			const { made, end } = segmentAt(granularity, text, from);
			if (end > at) return made;
			from = end;
		}
	},
	[runtime.SYMBOL_ITERATOR()]() {
		const { granularity, text } = dataIn(this, CLASS_SEGMENTS);
		const made = runtime.newObject(
			segmentIteratorPrototype,
			CLASS_SEGMENT_ITERATOR
		);
		runtime.setData(made, { granularity, text, at: 0 });
		return made;
	}
};
defineMethods(segmentsPrototype, segmentsMethods);

defineMethods(segmentIteratorPrototype, {
	next() {
		if (runtime.classOf(this) !== CLASS_SEGMENT_ITERATOR) {
			throw new TypeError("next called on what is no segment iterator");
		}
		const state = runtime.dataOf(this);
		if (state.at >= state.text.length) return { value: undefined, done: true };
		const { made, end } = segmentAt(state.granularity, state.text, state.at);
		state.at = end;
		return { value: made, done: false };
	}
});
defineValue(
	segmentIteratorPrototype,
	runtime.SYMBOL_TO_STRING_TAG(),
	"Segmenter String Iterator",
	CONFIGURABLE
);

module.exports = { SegmenterClass };
