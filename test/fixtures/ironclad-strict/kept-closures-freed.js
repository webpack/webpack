"use strict";

// A closure kept past its function is freed with the field holding it, or when
// that is given another, with the string, array or function it captured: Rust's
// `Rc<dyn Fn>`, each place it is read into one holder more.

// call: replaced(3)
// call: shared(4)
// call: replacedWhileRunning("a")
// call: dropsItself(5)
// call: made(2)
// call: chosen(true)
// call: chosen(false)
// call: inRecord("x")
// call: constructed("word")
// call: ownField(6)
// call: wrapped(2)
// call: looped(4)
// call: fewer(3)
// call: thrown(1)
// call: thrown(-1)
// call: moduleHeld("m")
// call: moduleHeld("n")
// call: letGo()
// call: handler(3)

/** @typedef {(n: number) => number} Step */

class Holder {
	constructor() {
		/** @type {Step | null} */
		this.kept = null;
		/** @type {string} */
		this.name = "holder";
	}

	/**
	 * @param {number} n a number
	 * @returns {number} what the closure gives, `-1` for none
	 */
	ask(n) {
		return this.kept === null ? -1 : this.kept(n);
	}
}

class Labeled {
	/**
	 * @param {Step} step what it does
	 * @param {string} label its label
	 */
	constructor(step, label) {
		/** @type {Step} */
		this.step = step;
		/** @type {string} */
		this.label = label;
	}
}

class Counter {
	/** @param {number} by how much each step adds */
	constructor(by) {
		/** @type {number} */
		this.total = 0;
		/** @type {number} */
		this.by = by;
		/** @type {Step} */
		this.add = (n) => n * this.by;
	}

	/**
	 * @param {number} n a number
	 * @returns {number} it, by the counter's step
	 */
	step(n) {
		return this.add(n) + this.add(1);
	}
}

/** @type {Step | null} */
let current = null;

/**
 * @param {number} count how many closures the field is given
 * @returns {number} what they gave
 */
const replaced = (count) => {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	let sum = 0;
	for (let i = 0; i < count; i++) {
		const text = `turn ${i} of ${count}, a text of its own`;
		holder.kept = (n) => n + text.length + i;
		sum += holder.ask(i);
	}
	holder.kept = null;
	return sum + holder.ask(1);
};

/**
 * @param {number} count a number
 * @returns {number} what the closure two holders keep gives, once one has let it go
 */
const shared = (count) => {
	/** @type {Mutable<Holder>} */
	const first = new Holder();
	/** @type {Mutable<Holder>} */
	const second = new Holder();
	const text = `shared by two holders ${count}`;
	first.kept = (n) => n + text.length;
	second.kept = first.kept;
	const read = first.kept;
	first.kept = null;
	const one = second.ask(count);
	second.kept = null;
	return one + (read === null ? 0 : read(1)) + second.ask(0);
};

/**
 * @param {string} text a text
 * @returns {string} what is read once the running closure has replaced itself
 */
const replacedWhileRunning = (text) => {
	const long = `${text} and what keeps it off the literals`;
	current = (n) => {
		current = null;
		const other = `${n}, taking the place of what was freed, ${n}`;
		return long.length * 1000 + other.length;
	};
	const given = current === null ? 0 : current(3);
	return `${given} ${current === null}`;
};

/**
 * @param {number} n a number
 * @returns {number} what a closure gives whose holder is let go before the call ends
 */
const dropsItself = (n) => {
	/** @type {Mutable<number[]>} */
	const list = [n, n + 1, n + 2];
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	holder.kept = /** @type {Move<Step>} */ ((m) => m + list.length + list[2]);
	const step = holder.kept;
	holder.kept = (m) => m;
	return (step === null ? 0 : step(1)) + holder.ask(1);
};

/**
 * @param {number} by how much
 * @returns {Step} a closure adding it
 */
const adder = (by) => (n) => n + by;

/**
 * @param {number} by how much
 * @returns {number} what a returned closure gives
 */
const made = (by) => {
	const add = adder(by);
	const more = adder(10);
	return add(1) + more(1);
};

/**
 * @param {boolean} twice which closure is kept
 * @returns {number} what it gives
 */
const chosen = (twice) => {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	const text = `${twice}`;
	holder.kept = twice ? (n) => n * 2 + text.length : null;
	return holder.ask(4);
};

/**
 * @param {string} text a text
 * @returns {{ step: Step, name: string }} a record keeping a closure
 */
const record = (text) => ({ step: (n) => n + text.length, name: `${text}!` });

/**
 * @param {string} text a text
 * @returns {string} what the record's closure gives
 */
const inRecord = (text) => {
	const made = record(`${text}${text}`);
	return `${made.step(1)}${made.name}`;
};

/**
 * @param {string} text a text
 * @returns {number} what the closure a constructor keeps gives
 */
const constructed = (text) => {
	const long = `${text}, ${text}`;
	const labeled = new Labeled((n) => n + long.length, "label");
	return labeled.step(2) + labeled.label.length;
};

/**
 * @param {number} by how much each step adds
 * @returns {number} what the closure reading its own object gives
 */
const ownField = (by) => new Counter(by).step(3);

/**
 * @param {number} by how much
 * @returns {number} what a closure calling the one it replaced gives
 */
const wrapped = (by) => {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	holder.kept = (n) => n + by;
	const inner = holder.kept;
	holder.kept = (n) => (inner === null ? 0 : inner(n) * 10);
	return holder.ask(1);
};

/**
 * @param {number} count how many turns
 * @returns {number} what the last closure gives, each wrapping the one before
 */
const looped = (count) => {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	holder.kept = (n) => n;
	for (let i = 0; i < count; i++) {
		/** @type {Step | null} */
		const before = holder.kept;
		holder.kept = (n) => (before === null ? 0 : before(n) + i);
	}
	return holder.ask(100);
};

/** @type {{ kept: ((n: number, m: number) => number) | null }} */
const two = { kept: null };

/**
 * @param {number} by how much
 * @returns {number} what a closure taking fewer than it is given gives
 */
const fewer = (by) => {
	/** @type {Mutable<{ kept: ((n: number, m: number) => number) | null }>} */
	const own = { kept: two.kept };
	own.kept = (n) => n + by;
	return own.kept === null ? 0 : own.kept(1, 2);
};

/**
 * @param {number} n a number
 * @returns {string} what is caught of a kept closure that throws
 */
const thrown = (n) => {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	const text = `below zero ${n}`;
	holder.kept = (m) => {
		if (m < 0) throw new Error(text);
		return m;
	};
	try {
		return `${holder.ask(n)}`;
	} catch (err) {
		return /** @type {Error} */ (err).message;
	}
};

/**
 * @param {string} text a text
 * @returns {number} what the closure module state holds gives
 */
const moduleHeld = (text) => {
	const long = `${text} held by the module`;
	current = (n) => n + long.length;
	return current === null ? 0 : current(1);
};

/**
 * @returns {boolean} whether module state let its closure go
 */
const letGo = () => {
	current = null;
	return current === null;
};

/**
 * @param {number} count how many
 * @returns {number} what a handler taken from a record's pattern gives
 */
const handler = (count) => {
	const { step, name } = record("handler");
	let sum = 0;
	for (let i = 0; i < count; i++) sum += step(i);
	return sum + name.length;
};

module.exports = {
	chosen,
	constructed,
	dropsItself,
	fewer,
	handler,
	inRecord,
	letGo,
	looped,
	made,
	moduleHeld,
	ownField,
	replaced,
	replacedWhileRunning,
	shared,
	thrown,
	wrapped
};
