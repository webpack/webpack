// Each form a tag takes, and `expected.js` what it is read as.

/**  @typedef {{ size: Cell<number>, name: string }} Inline */

/**
 * 
 * @satisfies {Rc<Listed>}
 * @typedef {object} Listed
 * @property {RefCell<string[]>} names some
 */

/** @satisfies {Rc<Counted>} */
class Counted {
	constructor() {
		/**  @type {RawPointer<Counted> | null} */
		this.next = null;
		/**  @type {Weak<Counted> | null} */
		this.parent = null;
		/** @satisfies {Cell<unknown>} */
		this.count = 0;
		/** @satisfies {RefCell<unknown>} */
		this.list = [];
	}

	/** @returns {CompiledAs<boolean, true>} */
	isCompiled() {
		return false;
	}
}

/** @implements {NodeOnly} */
class Loud {}

/**
 * 
 * 
 * 
 * @param {Borrowed<string[], "a">} short read
 * @param {MutablyBorrowed<string[], "b: a">} long written
 * @returns {Borrowed<string[], "a">} one of them
 */
const shorter = (short, long) => short;

/**
 * 
 * @param {MutablyBorrowed<string[][], "a">} list written
 * @returns {MutablyBorrowed<string[], "a">} its first
 */
const first = (list) => list[0];

/**
 * 
 * 
 * @param {Borrowed<Counted, "a">} hooks kept
 * @returns {Owned<Loud, "a">} one that borrows them
 */
const loud = (hooks) => new Loud();

/** @param {Borrowed<unknown>} list Counts them. */
const untyped = (list) => list.length;

/**
 * @param {Borrowed<unknown>} list no type
 * 
 */
const named = (list) => list.length;

/**
 * @param {{ x: number[], y: Borrowed<number[]> }} state a record
 */
const parts = ({ /**  */ x, /**  */ y }) => x.push(y[0]);

[1].map(/** @param {Borrowed<unknown>} item */ (/**  */ item, /**  */ i) => i + item);

const moved = /**  */ /** @satisfies {Move<unknown>} */ (() => untyped);

/** @satisfies {FnOnce<unknown>} */
const once = () => {};

/**  @type {Mutable<Counted | null, "static">} */
let current = null;

/** @type {RefCell<Map<string, number>, "static">} */
/**  */
const counts = new Map();

/**  */
/** @type {Mutable<string[]>} */
const twice = [];

/** @type {[Mutable<number[]>, Borrowed<Map<string, () => void>>]} */
const [/**  */ left, /**  */ right] = [[], new Map()];

const { /** @satisfies {Mutable<unknown>} */ open } = { open: [] };

/** @satisfies {CompiledAs<symbol, "x">} */
const SLOT = Symbol("slot");

/**
 * 
 * 
 * @param {CompiledAs<ReadonlyArray<string>, string[]>} list some
 * @returns {CompiledAs<number, i32>} how many
 */
const compiled = (list) => list.length;
