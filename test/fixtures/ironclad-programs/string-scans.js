"use strict";

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const NAME = /[-\w\u0080-\uffff]+/y;

/**
 * @param {string} text some text
 * @param {string} search what to look for
 * @param {i32} from where to start
 * @returns {i32} where it is
 */
function find(text, search, from) {
	return text.indexOf(search, from);
}

/**
 * @param {string} text some text
 * @param {string} search what to look for
 * @param {i32} at where
 * @returns {boolean} whether it is there
 */
function startsAt(text, search, at) {
	return text.startsWith(search, at);
}

/**
 * @param {string} text some text
 * @param {i32} from where to start
 * @returns {i32} where its run of name characters ends
 */
function nameEnd(text, from) {
	NAME.lastIndex = from;
	return NAME.test(text) ? NAME.lastIndex : -1;
}

/**
 * @param {string} text some text
 * @param {string} more what to add
 * @returns {string} which of the names looked up before and after adding are known
 */
function lookedUp(text, more) {
	const known = new Set([text, `${text}${more}`]);
	let name = `${text}`;
	let found = known.has(name) ? "a" : "-";
	name += more;
	found += known.has(name) ? "b" : "-";
	name += more;
	found += known.has(name) ? "c" : "-";
	return found;
}

/**
 * @param {string} text some text
 * @returns {i32} which name it is, compared with one of each length
 */
function named(text) {
	if (text === "") return 0;
	if (!("p" !== text)) return 1;
	if (text === "li") return 2;
	if (!("td\u00e9" !== text)) return 3;
	if (text === "body") return 4;
	if (!("small" !== text)) return 5;
	if (text === "strong") return 6;
	if (!("article" !== text)) return 7;
	if (text === "fieldset") return 8;
	if (!("blockquote" !== text)) return 9;
	if (text === "figcaption!") return 10;
	if (!("0123456789abcde" !== text)) return 11;
	if (text === "0123456789abcdef") return 12;
	if (!("0123456789abcdefg" !== text)) return 13;
	if (text === "\u2192") return 14;
	return -1;
}

/**
 * @param {string=} text some text, or none
 * @returns {i32} which name it is
 */
function maybeNamed(text) {
	if (text === "body") return 1;
	if (text === undefined) return 2;
	return text !== "" ? 3 : 4;
}

/**
 * @param {string} text some text
 * @returns {i32} which name it is
 */
function switched(text) {
	switch (text) {
		case "td":
			return 1;
		case "th":
		case "tr":
			return 2;
		case "template":
			return 3;
		default:
			return 0;
	}
}

/**
 * @param {string} text some text
 * @param {i32} from where to start
 * @param {i32} to where to stop
 * @returns {string} that part, between two others copied after it
 */
function part(text, from, to) {
	const cut = text.slice(from, to);
	return `<${cut}>${cut}|`;
}

/**
 * @param {string} first some text
 * @param {string} second some more
 * @returns {i32} whether they are equal, and how one starts the other
 */
function alike(first, second) {
	const same = first === second ? 1 : 0;
	return same + (first.startsWith(second, 0) ? 2 : 0);
}

module.exports.alike = alike;
module.exports.find = find;
module.exports.lookedUp = lookedUp;
module.exports.maybeNamed = maybeNamed;
module.exports.nameEnd = nameEnd;
module.exports.named = named;
module.exports.part = part;
module.exports.startsAt = startsAt;
module.exports.switched = switched;
