"use strict";

const table = { limit: 3, names: ["a", "b"] };

class Counter {
	/**
	 * @param {number} from where it starts
	 */
	constructor(from) {
		/** @type {number} */
		this.at = from;
		/** @type {string[]} */
		this.seen = [];
	}

	/**
	 * @param {string} name what is noted
	 * @returns {Counter} itself
	 */
	noteOne(name) {
		this.seen.push(name);
		this.at++;
		return this;
	}

	/**
	 * @param {i32} count how many
	 * @returns {unknown[]} what it has
	 */
	allOf(count) {
		const found = [];
		for (let i = 0; i < count; i++) {
			this.noteOne(`${table.names[i % 2]}${i}`);
			found.push(this.at, this.seen[this.seen.length - 1]);
		}
		if (this.at > table.limit) found.push(this.seen.length);
		return found;
	}

	overwritten() {
		return `first ${this.at}`;
	}
}

class Wider extends Counter {
	noteTwo() {
		return this.noteOne("two").noteOne("three").at;
	}
}

const show = (make) => {
	try {
		return make();
	} catch (err) {
		return `${err.name}: ${err.message}`;
	}
};

exports.calls = () => {
	const counter = new Counter(1);
	const wider = new Wider(5);
	return [
		counter.allOf(4),
		wider.allOf(2),
		wider.noteTwo(),
		counter.noteOne("x").noteOne("y").seen
	];
};
exports.others = () => {
	const { allOf, noteOne } = Counter.prototype;
	return [
		show(() => allOf.call({ at: 1, seen: [], noteOne }, 2)),
		show(() => allOf.call({ at: 1, seen: ["q"], noteOne: () => 1 }, 2)),
		show(() => allOf.call(undefined, 2)),
		show(() => allOf.call("text", 2)),
		show(() => allOf.call("text", 0)),
		show(() => new Counter(1).allOf("2")),
		show(() => new Counter(1).allOf(1.5)),
		show(() => noteOne.call(5, "x")),
		show(() => new Counter(1).missing(1))
	];
};
exports.changed = () => {
	const all = [];
	const { overwritten } = Counter.prototype;
	const counter = new Counter(1);
	const ask = (replace) => counter.overwritten(replace && replace());
	for (let i = 0; i < 6; i++) {
		if (i === 2) Counter.prototype.overwritten = () => `second ${i}`;
		if (i === 3) counter.overwritten = () => "own";
		if (i === 4) {
			delete counter.overwritten;
			Counter.prototype.overwritten = overwritten;
		}
		all.push(ask());
		// Read before its argument replaces it.
		all.push(
			ask(() => {
				Counter.prototype.overwritten = null;
			})
		);
		Counter.prototype.overwritten = overwritten;
	}
	Counter.prototype.overwritten = 12;
	all.push(show(() => counter.overwritten()));
	Counter.prototype.overwritten = overwritten;
	Object.defineProperty(counter, "overwritten", {
		configurable: true,
		get: () => () => "gotten"
	});
	all.push(counter.overwritten());
	return all;
};
exports.early = () => {
	const all = [];
	const read = () => later.value;
	all.push(show(read));
	const later = { value: 1 };
	all.push(read());
	return all;
};
