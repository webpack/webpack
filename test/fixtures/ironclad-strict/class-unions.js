"use strict";

// A union of classes, `Variable | Label | null`, is one pointer to an instance
// of any, as Rust's `enum` of a `Box` each: told apart by `instanceof`, a cast
// or a field one class alone has.

// call: kinds("vlvn")
// call: names("vlv")
// call: total("vvl")
// call: same("v")
// call: same("l")
// call: renamed("vl")
// call: labels("lvl")

/** @import { i32 } from "../../../tooling/ironclad/ironclad.d.ts" */

class Named {
	/**
	 * @param {string} name its name
	 */
	constructor(name) {
		/** @type {string} */
		this.name = name;
	}
}

class Variable extends Named {
	/**
	 * @param {string} name its name
	 * @param {number} kind how it is declared
	 */
	constructor(name, kind) {
		super(name);
		/** @type {number} */
		this.kind = kind;
		/** @type {number[]} */
		this.uses = [kind];
	}

	/**
	 * @param {number} by how much
	 * @returns {number} its kind, more
	 */
	raised(by) {
		return this.kind + by;
	}
}

class Label {
	/**
	 * @param {i32} depth how deep it is
	 * @param {string} name its name
	 */
	constructor(depth, name) {
		/** @type {i32} */
		this.depth = depth;
		/** @type {string} */
		this.name = name;
	}
}

/** @typedef {{ name: string }} NamedLike */
/** @typedef {Variable | Label | null} Definition */

/**
 * @param {Borrowed<Variable | Label | NamedLike | null | undefined>} value a definition
 * @returns {value is Variable} whether it is a variable
 */
const isVariable = (value) => value instanceof Variable;

/**
 * @param {string} text a letter for each definition
 * @returns {Definition[]} them
 */
const make = (text) => {
	/** @type {Mutable<Definition[]>} */
	const made = [];
	for (let i = 0; i < text.length; i++) {
		const letter = text[i];
		if (letter === "v") made.push(new Variable(`v${i}`, i));
		else if (letter === "l") made.push(new Label(i, `l${i}`));
		else made.push(null);
	}
	return made;
};

/**
 * @param {string} text a letter for each definition
 * @returns {string} what each is
 */
const kinds = (text) => {
	const made = make(text);
	let out = "";
	for (let i = 0; i < made.length; i++) {
		const definition = made[i];
		if (definition === null) out += "none ";
		else if (isVariable(definition)) out += `kind${definition.kind} `;
		else out += `depth${definition.depth} `;
	}
	return out;
};

/**
 * @param {string} text a letter for each definition
 * @returns {string} the name of each, which both classes have at places of their own
 */
const names = (text) => {
	const made = make(text);
	let out = "";
	for (const definition of made) out += `${definition.name} `;
	return out;
};

/**
 * @param {Borrowed<Variable>} variable a variable
 * @returns {number} its kind and uses
 */
const weigh = (variable) => variable.raised(10) + variable.uses.length;

/**
 * @param {string} text a letter for each definition
 * @returns {number} the variables weighed
 */
const total = (text) => {
	const made = make(text);
	let sum = 0;
	for (let i = 0; i < made.length; i++) {
		const definition = made[i];
		if (!isVariable(definition)) continue;
		sum += weigh(definition) + /** @type {Variable} */ (made[i]).kind;
		if (definition !== null) sum += definition.raised(1);
	}
	return sum;
};

/**
 * @param {string} text a letter
 * @returns {string} whether the first is itself, and another
 */
const same = (text) => {
	const made = make(text);
	const first = made[0];
	const other = new Variable("v0", 0);
	return `${first === made[0]} ${first === other} ${first !== other}`;
};

/**
 * @param {string} text a letter for each definition
 * @returns {string} their names, written through the union
 */
const renamed = (text) => {
	/** @type {Mutable<Definition[]>} */
	const made = make(text);
	for (let i = 0; i < made.length; i++) made[i].name += "!";
	let out = "";
	for (const definition of made) out += definition.name;
	return out;
};

/**
 * @param {string} text a letter for each definition
 * @returns {number} how deep the labels are
 */
const labels = (text) => {
	let sum = 0;
	for (const definition of make(text)) {
		if (definition instanceof Label) sum += definition.depth + 1;
	}
	return sum;
};

module.exports = { kinds, labels, names, renamed, same, total };
