"use strict";

// Functions of strings and booleans, called with what their types say and with
// what they do not.

const SEPARATOR = "-";

/**
 * @param {string} text a text
 * @returns {string} its words, joined by `-`
 */
function dashed(text) {
	let result = "";
	let start = 0;
	for (let i = 0; i <= text.length; i++) {
		if (i < text.length && text.charCodeAt(i) !== 32) continue;
		if (i > start) {
			result += `${result === "" ? "" : SEPARATOR}${text.slice(start, i)}`;
		}
		start = i + 1;
	}
	return result;
}

/**
 * @param {string} text a text, changed here alone
 * @param {string=} ending what it gets
 * @param {boolean=} isLoud whether it is loud
 * @returns {string} it
 */
function ended(text, ending = "!", isLoud = false) {
	text += ending;
	return isLoud ? text.toUpperCase() : text.trim();
}

/**
 * @param {string} text a text
 * @param {string=} other another
 * @returns {string} which there are
 */
function given(text, other) {
	return other === undefined ? `${text.length}` : `${text.length},${other}`;
}

/**
 * @param {string} text a text
 * @returns {number} the digit it starts with
 */
function digitOf(text) {
	const digit = Number.parseInt(text, 10);
	if (Number.isNaN(digit)) throw new RangeError(`no digit: ${text}`);
	return digit;
}

/**
 * @param {string} text a text
 * @param {number} count how often
 * @returns {string} it that often
 */
const repeated = (text, count) => text.repeat(count).slice(0, 40);

/**
 * @param {string} kind a name
 * @returns {string} what it is
 */
function described(kind) {
	switch (`<${kind.toLowerCase()}>`) {
		case "<a>":
			return "first";
		case "<b>": {
			const doubled = kind + kind;
			return doubled;
		}
		default:
			return "other";
	}
}

/**
 * @param {string} first a text
 * @param {string=} last another, changed here alone
 * @returns {string} both
 */
function glued(first, last = "a b") {
	last += first;
	return last.trim();
}

/**
 * @param {string} text a text
 * @param {number} from where to look from
 * @returns {number} where nothing is: the end, past it
 */
const nothingIn = (text, from) => text.indexOf("", from);

const values = [
	"",
	"a b  c",
	" B",
	"b",
	"12 x",
	"\u0416 \u{1F600}",
	["1", "2"].join(" "),
	0,
	-1,
	1.5,
	true,
	false,
	null,
	undefined,
	["a b"],
	{ length: 3, slice: () => "sliced", charCodeAt: () => 7 },
	new String("7 up")
];

const tried = (run) => {
	try {
		const value = run();
		return `${typeof value} ${String(value)}`;
	} catch (err) {
		return `${err.name}: ${err instanceof RangeError}`;
	}
};

const all = (run) =>
	values.map((first) =>
		values.map((second) => tried(() => run(first, second)))
	);

exports.dashed = () => all(dashed);
exports.ended = () => [
	all(ended),
	all((first, second) => ended("a", first, second)),
	// What a function changes is its own.
	values.map(String)
];
exports.glued = () => [all(glued), all((first) => glued(first)), all(glued)];
exports.nothingIn = () => all(nothingIn);
exports.readsWhatNothingHas = () =>
	values.slice(0, 14).map((key) => {
		try {
			return undefined[key];
		} catch (err) {
			return err.message;
		}
	});
exports.given = () => [all(given), given("a"), given.length];
exports.digitOf = () => all(digitOf);
exports.repeated = () => all(repeated);
exports.described = () => all(described);
exports.thrown = () => {
	const messages = [];
	for (let i = 0; i < 150; i++) {
		try {
			digitOf("x");
		} catch (err) {
			messages.push(
				`${err.constructor === RangeError} ${err.message} ${Object.keys(err)}`
			);
		}
	}
	return [...new Set(messages), digitOf("7")];
};
