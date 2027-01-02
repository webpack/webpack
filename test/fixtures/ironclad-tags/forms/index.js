// Each form a tag takes, and `expected.js` what it is read as.

/** @cell size @typedef {{ size: number, name: string }} Inline */

/**
 * @cell names
 * @rc
 * @typedef {object} Listed
 * @property {string[]} names some
 */

/** @rc */
class Counted {
	constructor() {
		/** @unsafe @type {Counted | null} */
		this.next = null;
		/** @weak @type {Counted | null} */
		this.parent = null;
		/** @cell */
		this.count = 0;
		/** @cell */
		this.list = [];
	}

	/** @ironclad true */
	isCompiled() {
		return false;
	}
}

/** @ironclad never */
class Loud {}

/**
 * @borrow short 'a
 * @borrowMut long 'b
 * @outlives 'b 'a
 * @param {string[]} short read
 * @param {string[]} long written
 * @returns {string[]} 'a one of them
 */
const shorter = (short, long) => short;

/**
 * @bm list 'a
 * @param {string[][]} list written
 * @returns {string[]} 'a its first
 */
const first = (list) => list[0];

/**
 * @move return 'a
 * @borrow hooks 'a
 * @param {Counted} hooks kept
 * @returns {Loud} one that borrows them
 */
const loud = (hooks) => new Loud();

/** @b list Counts them. */
const untyped = (list) => list.length;

/**
 * @param list no type
 * @b list
 */
const named = (list) => list.length;

/**
 * @param {{ x: number[], y: number[] }} state a record
 */
const parts = ({ /** @mut */ x, /** @b */ y }) => x.push(y[0]);

[1].map((/** @b */ item, /** @mut */ i) => i + item);

const moved = /** @move */ () => untyped;

/** @once */
const once = () => {};

/** @mut 'static @type {Counted | null} */
let current = null;

/** @type {RefCell<Map<string, number>>} */
/** 'static */
const counts = new Map();

/** @mut */
/** @type {Mutable<string[]>} */
const twice = [];

/** @type {[number[], Map<string, () => void>]} */
const [/** @mut */ left, /** @b */ right] = [[], new Map()];

const { /** @mut */ open } = { open: [] };

/** @ironclad "x" */
const SLOT = Symbol("slot");

/**
 * @ironclad list: string[]
 * @ironclad return: i32
 * @param {ReadonlyArray<string>} list some
 * @returns {number} how many
 */
const compiled = (list) => list.length;
