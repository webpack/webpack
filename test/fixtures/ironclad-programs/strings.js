"use strict";

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {i32} code a character code
 * @returns {boolean} whether it can be in an identifier, ASCII only
 */
function isIdentifierChar(code) {
	return (
		(code >= 97 && code <= 122) ||
		(code >= 65 && code <= 90) ||
		(code >= 48 && code <= 57) ||
		code === 36 ||
		code === 95
	);
}

/**
 * The shape of the parser's `readWord`: identifier characters from `start`.
 * @param {string} input the source, borrowed
 * @param {i32} start where the word starts
 * @returns {string} the word
 */
function readWord(input, start) {
	let pos = start;
	while (pos < input.length && isIdentifierChar(input.charCodeAt(pos))) pos++;
	return input.slice(start, pos);
}

/**
 * @param {string} word a word, borrowed
 * @returns {i32} its keyword's kind, `0` for an identifier
 */
function keywordKind(word) {
	switch (word) {
		case "let":
			return 1;
		case "const":
			return 2;
		case "function":
			return 3;
		case "return":
			return 4;
		default:
			return 0;
	}
}

/**
 * @param {i32} code the character after a backslash
 * @returns {string} what the escape stands for
 */
function escaped(code) {
	switch (code) {
		case 110:
			return "\n";
		case 116:
			return "\t";
		default:
			return "?";
	}
}

/**
 * The shape of the parser's `readString`: up to the closing quote, cooking escapes.
 * @param {string} input the source, borrowed
 * @param {i32} start where the opening quote is
 * @returns {string} the string's value
 */
function readString(input, start) {
	const quote = input.charCodeAt(start);
	let out = "";
	let pos = start + 1;
	let chunkStart = pos;
	while (pos < input.length) {
		const code = input.charCodeAt(pos);
		if (code === quote) break;
		if (code === 92) {
			out += input.slice(chunkStart, pos);
			out += escaped(input.charCodeAt(pos + 1));
			pos += 2;
			chunkStart = pos;
			continue;
		}
		pos++;
	}
	out += input.slice(chunkStart, pos);
	return out;
}

/**
 * @param {i32} which which source
 * @returns {string} a source to scan
 */
function source(which) {
	switch (which) {
		case 0:
			return "let answer = 'forty\\ttwo\\n';";
		case 1:
			return "function f() { return \"café → bar\"; }";
		default:
			return "const $_x9 = 'a' + 'b\\q';";
	}
}

/**
 * @param {i32} which which source
 * @returns {i32} a checksum of what scanning it read
 */
function scan(which) {
	const input = source(which);
	return scanSource(input);
}

/**
 * Scans a source: words, keywords and strings, as the parser's tokenizer reads them.
 * @param {string} input the source, borrowed
 * @returns {i32} a checksum of what was read
 */
function scanSource(input) {
	let checksum = 0;
	let pos = 0;
	while (pos < input.length) {
		const code = input.charCodeAt(pos);
		if (isIdentifierChar(code)) {
			const word = readWord(input, pos);
			checksum = checksum * 31 + keywordKind(word) * 7 + word.length;
			pos += word.length;
		} else if (code === 39 || code === 34) {
			const value = readString(input, pos);
			checksum =
				checksum * 31 + value.length + (value.length > 0 ? value.charCodeAt(0) : 0);
			const end = input.indexOf(input.slice(pos, pos + 1), pos + 1);
			pos = end < 0 ? input.length : end + 1;
		} else {
			pos++;
		}
		checksum = checksum % 1000003;
	}
	return checksum;
}

/**
 * @param {i32} count how many parts
 * @returns {i32} the joined string's length and a character, the parts made and released in turn
 */
function joined(count) {
	let out = "a";
	for (let i = 0; i < count; i++) out = out + "b";
	const copy = out;
	const part = copy.slice(1, -1);
	if (part === "bb" || out.indexOf("bbb") > 0) return part.length + 100;
	return out.length + "é→".length + (part.length > 0 ? part.charCodeAt(0) : 0);
}

/**
 * @param {i32} rounds how many sources to look at
 * @returns {i32} a sum of what each starts with, from a switch on a new string
 */
function starts(rounds) {
	let total = 0;
	for (let i = 0; i < rounds; i++) {
		switch (source(i % 3).slice(0, 3)) {
			case "let":
				total += 1;
				continue;
			case "fun":
				if (i > 4) return total + 100;
				total += 2;
				break;
			default:
				total += 3;
		}
	}
	return total;
}

/**
 * @param {string} text where to look
 * @param {string} search what to look for
 * @param {i32} from where to start
 * @returns {i32} where `search` first is from `from`, `-1` when absent
 */
function find(text, search, from) {
	return text.indexOf(search, from);
}

/**
 * @param {string} text a string, borrowed
 * @param {i32} at a position
 * @returns {string} what the string methods give for it, joined
 */
function methods(text, at) {
	const parts = [
		text.charAt(at),
		text.charAt(),
		String(text.endsWith("x")),
		String(text.endsWith("ab", at)),
		String(text.lastIndexOf("a")),
		String(text.lastIndexOf("a", at)),
		text.repeat(at < 0 ? 0 : at),
		text.trim(),
		text.trimStart(),
		text.trimEnd()
	];
	let joined = "";
	for (const part of parts) joined += "[" + part + "]";
	return joined;
}

/**
 * @param {string} text ASCII, borrowed
 * @returns {string} it uppercased
 */
function upper(text) {
	return text.toUpperCase();
}

/**
 * @param {string} name a name, borrowed
 * @param {i32} count a count
 * @param {number} ratio a ratio
 * @returns {string} the three in templates, as `format!` writes them
 */
function templates(name, count, ratio) {
	const done = count > 2;
	const line = `${name} has ${count} at ${ratio}: ${done}`;
	return `${line}${""}` + `[${`${name}`}]` + `tab\t` + `${count}` + ``;
}

/**
 * @param {string} text a string, borrowed
 * @param {i32} count how many units each slice takes
 * @returns {string} neighbouring slices, grown after being joined with nothing, and where units are
 */
function shortSlices(text, count) {
	const first = text.slice(0, count);
	const next = text.slice(count, count * 2);
	const empty = text.slice(0, 0);
	let grown = first + empty;
	grown += "!";
	let other = empty + next;
	other += "?";
	return `${first}|${next}|${grown}|${other}|${text.indexOf("b")},${text.indexOf("\u2192", 1)},${text.indexOf("\u00e9", -3)},${text.indexOf("a", 99)},${text.includes("&")}`;
}

module.exports = {
	find,
	joined,
	keywordKind,
	methods,
	readString,
	readWord,
	scan,
	scanSource,
	shortSlices,
	starts,
	templates,
	upper
};
