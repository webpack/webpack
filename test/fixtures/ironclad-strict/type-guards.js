"use strict";

// `@returns {value is T}` tells the caller of a value it still has, so it is
// lent, as Rust's `fn is_t(value: &V) -> bool`; a field some classes of a
// union have tells which it is.

// call: counted("vlnvv", 1)
// call: counted("", 1)
// call: names("vlnv")
// call: labels("vlnl")

class Variable {
	/**
	 * @param {number} kind its kind
	 * @param {string} name its name
	 */
	constructor(kind, name) {
		/** @type {number} */
		this.kind = kind;
		/** @type {string} */
		this.name = name;
	}
}

class Label {
	/** @param {string} name its name */
	constructor(name) {
		/** @type {string} */
		this.name = name;
		/** @type {string[]} */
		this.places = [name, name];
	}
}

/** @typedef {Variable | Label | null} Definition */

/**
 * @param {Variable | Label | null | undefined} value a definition
 * @returns {value is Variable} whether it is a variable
 */
const isVariable = (value) =>
	value !== null &&
	value !== undefined &&
	/** @type {Variable} */ (value).kind !== undefined;

/**
 * @param {Definition | undefined} value a definition
 * @returns {boolean} whether there is none
 */
const isNone = (value) => value === undefined || value === null;

/**
 * @param {string} text a letter for each definition
 * @returns {Definition[]} them
 */
const definitionsOf = (text) => {
	/** @type {Mutable<Definition[]>} */
	const made = [];
	for (let i = 0; i < text.length; i++) {
		const letter = text[i];
		if (letter === "v") made.push(new Variable(i % 2, `v${i}`));
		else if (letter === "l") made.push(new Label(`l${i}`));
		else made.push(null);
	}
	return made;
};

/**
 * @param {string} text a letter for each definition
 * @param {number} kind a kind
 * @returns {string} how many variables there are, and how many of that kind
 */
const counted = (text, kind) => {
	let variables = 0;
	let some = 0;
	for (const definition of definitionsOf(text)) {
		if (!isVariable(definition)) continue;
		variables++;
		if (isVariable(definition) && definition.kind === kind) some++;
	}
	return `${variables} ${some}`;
};

/**
 * @param {string} text a letter for each definition
 * @returns {string} the name of each there is
 */
const names = (text) => {
	const definitions = definitionsOf(text);
	let out = "";
	for (const definition of definitions) {
		out += isVariable(definition)
			? `${definition.name}=${definition.kind} `
			: "- ";
	}
	return out;
};

/**
 * @param {string} text a letter for each definition
 * @returns {number} how many places the labels have, and how many are none
 */
const labels = (text) => {
	let count = 0;
	for (const definition of definitionsOf(text)) {
		if (definition === null) {
			count += 100;
		} else if (/** @type {Variable} */ (definition).kind === undefined) {
			count += /** @type {Label} */ (definition).places.length;
		}
	}
	return isNone(null) ? count : -1;
};

module.exports = { counted, labels, names };
