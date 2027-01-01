"use strict";

// What a static method breaks is refused as in any function, and so is what
// only its class decides: `this`, a field, an accessor, a value given to its name.

/** @import { Borrowed, i32, Mutable, MutablyBorrowed, FnOnce } from "../../../tooling/ironclad/ironclad.d.ts" */

const { Replaced } = require("./files/static-replaced");

class Token {
	/**
	 * @param {string} text its text
	 */
	constructor(text) {
		/** @type {string} */
		this.text = text;
		/** @type {i32[]} */
		this.places = [1, 2];
	}

	/**
	 * @param {string} text its text
	 * @returns {Token} a token
	 */
	static of(text) {
		return new Token(text);
	}

	/**
	 * @param {Token} token a token, taken
	 * @returns {string} what it was
	 */
	static take(token) {
		return token.text;
	}

	/**
	 * @param {Token} token a token, taken twice
	 * @returns {string} what it was
	 */
	static twice(token) {
		return Token.take(token) + Token.take(token); // refused: E0382
	}

	/**
	 * @param {Borrowed<Token>} token a token, lent
	 */
	static write(token) {
		token.text = "b"; // refused: E0594
	}

	/**
	 * @param {MutablyBorrowed<Token>} token a token, changed
	 */
	static change(token) {
		token.text = "c";
	}

	/**
	 * @param {Borrowed<Token>} token a token, lent
	 * @returns {Token} it, given away
	 */
	static give(token) {
		return token; // refused: E0507
	}

	/**
	 * @param {Borrowed<Token, "a">} token a token, lent
	 * @returns {Borrowed<i32[], "a">} its places
	 */
	static places(token) {
		return token.places;
	}

	/**
	 * @param {string} text its text
	 * @returns {Token} a token of the class it is called on
	 */
	static made(text) {
		return new this(text); // refused: `this` in the static method `Token.made` is the class it is called on, which may be a subclass: name the class, `Token`
	}

	/**
	 * @param {string} text its text
	 * @returns {string} by another static method
	 */
	static chained(text) {
		return this.take(new Token(text)); // refused: `this` in the static method `Token.chained`
	}

	/**
	 * @param {FnOnce<() => i32>} done what finishes
	 * @returns {i32} what it answers
	 */
	static finish(done) {
		return done() + done(); // refused: E0382
	}

	/**
	 * @returns {string} what is no static method above
	 */
	static above() {
		return super.toString();
	}

	/**
	 * @returns {string} its text
	 */
	name() {
		return this.text;
	}
}

class Word extends Token {}

class Name extends Token {}

/**
 * @returns {string} what was moved away
 */
const moved = () => {
	const token = Token.of("a");
	const text = Token.take(token);
	return text + token.text; // refused: E0382
};

/**
 * @returns {string} what an inherited one took
 */
const movedInherited = () => {
	const name = new Name("a");
	const text = Name.take(name);
	return text + name.name(); // refused: E0382
};

/**
 * @returns {Borrowed<i32[], "a">} a local's places
 */
const local = () => {
	const token = Token.of("a");
	return Token.places(token); // refused: E0515
};

/**
 * @returns {i32} what is changed while it is lent
 */
const lent = () => {
	/** @type {Mutable<Token>} */
	const token = Token.of("a");
	const places = Token.places(token);
	Token.change(token); // refused: E0502
	return places[0];
};

/**
 * @returns {string} what no `mut` was written on
 */
const unwritable = () => {
	const token = Token.of("a");
	Token.change(token); // refused: E0596
	return token.text;
};

/**
 * @returns {string} an argument of another type
 */
const mistyped = () => Token.of(1).text; // refused: `1` does not fit in `string`

/**
 * @returns {string} an instance's method, called on the class
 */
const instance = () => Token.name(); // refused: `Token.name` is a method of its instances, and the class is none

/**
 * @returns {number} what another file gave it
 */
const replaced = () => Replaced.one() + Replaced.two(); // refused: `Replaced.one` is given another value: a static method keeps the function it is declared with

/**
 * @returns {string} what its class has no static method for
 */
const above = () => Token.above(); // refused: `Token.above` reads of `super` what is no static method of a class above it

/**
 * @returns {string} by a name of something else
 */
const shadowed = () => {
	const Word = "a";
	return Word + Token.take(new Token("b"));
};

/**
 * @returns {string} which the other name makes unknown
 */
const unknown = () => Word.take(new Token("b")); // refused: `Word` names something else in this file too: rename that, so `Word.take` is one function

module.exports = {
	above,
	instance,
	lent,
	mistyped,
	moved,
	movedInherited,
	replaced,
	shadowed,
	unknown,
	unwritable
};
