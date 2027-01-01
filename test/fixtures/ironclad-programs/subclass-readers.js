"use strict";

// A scanner extended as the parser's TypeScript half extends the JavaScript
// one: overrides taking fewer parameters, its own methods passed to a base's
// `scan`, and notes kept per record by the record's address.

/** @import { Borrowed, CompiledAs, i32, Mutable, MutablyBorrowed, NonZeroI32, RawPointer } from "../../../tooling/ironclad/ironclad" */

/** @enum {i32} */
const Kind = { word: 1, number: 2, gap: 3 };

/** @type {Readonly<Record<i32, i32>>} what each kind is written as, by it */
const WRITTEN_AS = Object.freeze({
	[Kind.word]: 10,
	[Kind.number]: 20,
	7: 70
});

/** @type {Readonly<Record<string, i32>>} each modifier's bit */
const MODIFIERS = { open: 1, shut: 2 };

class Piece {
	/**
	 * @param {i32} kind its `Kind`
	 */
	constructor(kind) {
		this.kind = kind;
	}
}

class Scanner {
	/**
	 * @param {string} text what it reads
	 */
	constructor(text) {
		/** @type {string} */
		this.text = text;
		/** @type {i32} */
		this.pos = 0;
		/** @type {boolean} */
		this.nested = false;
		/** @type {string[]} */
		this.names = [];
	}

	/**
	 * Runs a reader, putting the position back after it.
	 * @param {(this: Scanner, from: i32, strict: boolean) => i32} read the reader
	 * @param {boolean} strict what the reader is told
	 * @returns {i32} where it stopped, -1 where it read nothing
	 */
	scan(read, strict) {
		const pos = this.pos;
		const end = read.call(this, pos, strict);
		this.pos = pos;
		return end;
	}

	/**
	 * @param {string} name a name
	 * @param {i32} at where it is
	 * @param {Borrowed<Piece>} piece what it is in
	 * @returns {void}
	 */
	declare(name, at, piece) {
		this.names.push(`${name}@${at}:${piece.kind}`);
	}

	/**
	 * @param {i32} at where it is
	 * @param {MutablyBorrowed<string[]>=} seen where each word is told
	 * @returns {i32} the kind read
	 */
	read(at, seen) {
		if (seen !== undefined) seen.push(`w${at}`);
		return Kind.word;
	}
}

class NumberScanner extends Scanner {
	/**
	 * @param {string} text what it reads
	 */
	constructor(text) {
		super(text);
		/** @type {Map<RawPointer<Piece>, i32>} each piece's weight */
		this._weights = new Map();
		/** @type {Set<RawPointer<Piece>>} the pieces put aside */
		this._aside = new Set();
	}

	/**
	 * Takes the name alone: the rest is dropped.
	 * @param {string} name a name
	 * @returns {void}
	 */
	declare(name) {
		this.names.push(`#${name}`);
	}

	/**
	 * @param {i32} at where it is
	 * @param {MutablyBorrowed<string[]>=} seen where each word is told
	 * @returns {i32} the kind read
	 */
	read(at, seen) {
		const code = this.text.charCodeAt(at);
		return code >= 48 && code <= 57
			? this.nestedRead(at, seen)
			: super.read(at, seen);
	}

	/**
	 * @param {i32} at where it is
	 * @param {MutablyBorrowed<string[] | undefined>} seen where each word is told, perhaps nowhere
	 * @returns {i32} the kind read
	 */
	nestedRead(at, seen) {
		const { nested } = this;
		if (nested) return Kind.number;
		this.nested = true;
		const kind = this.read(at, seen);
		this.nested = nested;
		return kind;
	}

	/** @returns {i32} the end of the digits there, -1 where there are none */
	readDigits() {
		const from = this.pos;
		while (this.pos < this.text.length && this.read(this.pos) === Kind.number) {
			this.pos++;
		}
		return this.pos === from ? -1 : this.pos;
	}

	/**
	 * @param {Borrowed<Piece>} piece a piece
	 * @param {i32} weight what it weighs
	 * @returns {i32} what it weighed before, 0 where it was not weighed
	 */
	weigh(piece, weight) {
		const before = this._weights.get(piece);
		this._weights.set(piece, weight);
		if (weight > 1) this._aside.add(piece);
		return before === undefined ? 0 : before;
	}

	/**
	 * @param {Borrowed<Piece>} piece a piece
	 * @returns {boolean} whether it was put aside, which it then is no more
	 */
	takeBack(piece) {
		return this._aside.delete(piece);
	}

	/** @returns {i32} where the digits end, read as the base's scan reads them */
	digits() {
		return this.scan(this.readDigits, true);
	}
}

/**
 * Passes a subclass's method with an instance of the base.
 * @param {string} text what it reads
 * @returns {i32} nothing: no digits are read by a scanner knowing none
 */
const wrongInstance = (text) => {
	/** @type {Mutable<Scanner>} */
	const scanner = new Scanner(text);
	const numbers = new NumberScanner(text);
	return scanner.scan(numbers.readDigits, false);
};

/**
 * @param {string} text digits and words
 * @returns {string} what each scanner makes of it
 */
const scanned = (text) => {
	/** @type {Mutable<NumberScanner>} */
	const numbers = new NumberScanner(text);
	const first = new Piece(Kind.word);
	const second = new Piece(Kind.gap);
	/** @type {Mutable<string[]>} */
	const seen = [];
	let out = `${numbers.digits()} ${numbers.pos}`;
	/** @type {Mutable<Scanner[]>} */
	const all = [new Scanner(text)];
	all.push(numbers);
	for (let i = 0; i < all.length; i++) {
		/** @type {MutablyBorrowed<Scanner>} */
		const scanner = all[i];
		scanner.declare("a", 4, first);
		out += ` ${scanner.read(0, seen)} ${scanner.read(0)} ${scanner.names.join()}`;
	}
	/** @type {Mutable<NumberScanner>} */
	const weighed = new NumberScanner("");
	out += ` ${weighed.weigh(first, 1)}${weighed.weigh(second, 2)}${weighed.weigh(first, 3)}`;
	out += ` ${weighed.takeBack(first)}${weighed.takeBack(first)}${weighed.takeBack(second)}`;
	return `${out} ${seen.join()}`;
};

/**
 * @param {i32} kind a kind
 * @param {string} word a modifier, or another word
 * @returns {string} what the kind is written as, and the modifier's bit
 */
const written = (kind, word) => {
	const as = WRITTEN_AS[kind];
	const bit = MODIFIERS[word];
	let flags = 8;
	if (bit !== undefined) flags |= /** @type {i32} */ (bit);
	if (bit !== undefined) flags = (flags << 4) | bit;
	return `${as === undefined ? "-" : `${as}`} ${flags}`;
};

/**
 * @param {i32=} id an id, `0` or left out for none
 * @returns {NonZeroI32 | null} it, `null` for none
 */
const idOf = (id) => {
	const held = /** @type {NonZeroI32 | null | undefined} */ (id);
	return held ? held : null;
};

/**
 * @returns {string} an id, `0` and none given
 */
const ids = () =>
	`${idOf(3) === null ? "-" : "+"}${idOf(0) === null ? "-" : "+"}${idOf() === null ? "-" : "+"}`;

/**
 * @param {i32} to where the items go
 * @param {i32} from the first of them
 * @param {i32} end past the last of them
 * @returns {string} eight items, some moved
 */
const moved = (to, from, end) => {
	/** @type {Mutable<Int32Array>} */
	const items = new Int32Array(8);
	for (let i = 0; i < 8; i++) items[i] = i;
	items.copyWithin(to, from, end);
	items.copyWithin(6, 7);
	let out = "";
	for (let i = 0; i < 8; i++) out += `${items[i]}`;
	return out;
};

/**
 * @overload
 * @param {typeof Scanner} Reader what reads
 * @param {string} text what it reads
 * @returns {i32} the kind at the start
 */
/**
 * @overload
 * @param {typeof NumberScanner} Reader what reads
 * @param {string} text what it reads
 * @returns {i32} the kind at the start
 */
/**
 * @param {typeof Scanner} Reader what reads, perhaps extended
 * @param {string} text what it reads
 * @returns {i32} the kind at the start
 */
const kindBy = (Reader, text) => {
	/** @type {Mutable<Scanner>} */
	const reader = new Reader(text);
	return reader.read(0);
};

/**
 * @overload
 * @param {string} text what is read
 * @param {true} twice whether it is read again
 * @returns {i32} the kinds both scanners read
 */
/**
 * @overload
 * @param {string} text what is read
 * @param {false} twice whether it is read again
 * @returns {i32} the kind the scanner of words reads
 */
/**
 * @param {string} text what is read
 * @param {boolean} twice whether it is read again
 * @returns {i32} the kinds read
 */
const kinds = (text, twice) => {
	/** @returns {i32} the kinds, read from a closure of an `@overload` copy */
	const readAll = () =>
		twice
			? kindBy(Scanner, text) * 10 + kindBy(NumberScanner, text)
			: kindBy(Scanner, text);
	return readAll();
};

/**
 * @param {string} text what is read
 * @returns {string} the kinds by each copy
 */
const bothKinds = (text) => `${kinds(text, true)} ${kinds(text, false)}`;

/** @returns {i32} what compiled code gives in place of `hostSum` */
const two = () => 2;

/**
 * @param {i32} a a number
 * @param {i32} b a number
 * @returns {CompiledAs<i32, typeof two>} 2 here too; the function called takes neither
 */
const hostSum = (a, b) => (a === b ? two() : two());

/** @returns {i32} what `hostSum` gives */
const summed = () => hostSum(1, 1);

module.exports = {
	bothKinds,
	ids,
	moved,
	scanned,
	summed,
	written,
	wrongInstance
};
