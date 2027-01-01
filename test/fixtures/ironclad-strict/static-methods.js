"use strict";

// A static method is a function named by its class, Rust's `A::make`: made,
// lent, inherited, passed as a value and taken from other files.

// call: made(3)
// call: beside(4)
// call: described(7)
// call: left(5)
// call: longest("abc", "de")
// call: longest("a", "de")
// call: bumped(2)
// call: finished(4)
// call: inherited(6)
// call: imported(6)
// call: late(3)
// call: paired(8)
// call: paths("x")
// call: value(5)
// call: listed(4)
// call: closed(5)
// call: counted(5)
// call: caught(-1)
// call: caught(2)
// call: loaded(1)
// call: held(3)
// call: spilled(3)
// call: spilled(-3)
// call: exported(4)

/** @import { Borrowed, i32, Mutable, MutablyBorrowed, FnOnce } from "../../../tooling/ironclad/ironclad.d.ts" */

const Base = require("./files/static-base");
const { Pair, Square } = require("./files/static-shapes");

class Point {
	/**
	 * @param {i32} x across
	 * @param {i32} y down
	 */
	constructor(x, y) {
		/** @type {i32} */
		this.x = x;
		/** @type {i32} */
		this.y = Point.clamp(y);
	}

	// A factory, and one through another.
	/**
	 * @param {i32} x across
	 * @param {i32} y down
	 * @returns {Point} a point there
	 */
	static of(x, y) {
		return new Point(x, y);
	}

	/**
	 * @param {i32} at both
	 * @returns {Point} a point there
	 */
	static diagonal(at) {
		return Point.of(at, at);
	}

	/**
	 * @param {i32} value a value
	 * @returns {i32} it, at most 100
	 */
	static clamp(value) {
		return value > 100 ? 100 : value;
	}

	/**
	 * @param {Borrowed<Point>} point a point
	 * @returns {i32} both added
	 */
	static sum(point) {
		return point.x + point.y;
	}

	/**
	 * @returns {i32} both added, by the static method of its name
	 */
	sum() {
		return Point.sum(this) * 10;
	}

	/**
	 * @param {MutablyBorrowed<Point>} point a point, moved
	 * @param {i32=} by how much
	 */
	static move(point, by = 1) {
		point.x += by;
	}

	/**
	 * @param {Point} point a point, taken
	 * @returns {i32} what it was
	 */
	static take(point) {
		return point.x;
	}

	/**
	 * @param {string} name a name
	 * @param {number=} times how often, once by default
	 * @returns {string} it repeated
	 */
	static label(name, times) {
		return times === undefined ? name : name.repeat(times);
	}

	/**
	 * @param {FnOnce<(value: i32) => i32>} done what finishes
	 * @param {i32} value given to it
	 * @returns {i32} what it answers
	 */
	static finish(done, value) {
		return done(value);
	}

	/**
	 * @param {Borrowed<string[], "a">} first one
	 * @param {Borrowed<string[], "a">} second another
	 * @returns {Borrowed<string[], "a">} the longer
	 */
	static longer(first, second) {
		if (first.length >= second.length) return first;
		return second;
	}

	/**
	 * @param {...i32} values some values
	 * @returns {i32} them added up
	 */
	static total(...values) {
		let sum = 0;
		for (const value of values) sum += value;
		return sum;
	}

	/**
	 * @param {i32} depth how deep
	 * @returns {i32} how many calls that took, each one deeper
	 */
	static descend(depth) {
		return depth === 0 ? 1 : 1 + Point.descend(depth - 1);
	}

	/**
	 * @param {i32} value a value
	 * @returns {i32} it
	 */
	static checked(value) {
		if (value < 0) throw new RangeError(`below: ${value}`);
		return value;
	}

	/**
	 * @param {i32[]} values some values, taken
	 * @returns {i32} their sum, or what stops it while it owns a point and them
	 */
	static drained(values) {
		const corner = Point.of(1, 1);
		let sum = corner.sum();
		for (const value of values) sum += Point.checked(value);
		return sum;
	}
}

class Corner extends Point {
	/**
	 * @param {i32} at both
	 * @returns {Point} a corner's point, its own of that name
	 */
	static diagonal(at) {
		return Corner.of(at, at + 1);
	}
}

/** @type {i32[]} */
const LOADED = [Point.clamp(300), Corner.clamp(7)];

/**
 * @param {i32} x across
 * @returns {i32} both of a point made
 */
const made = (x) => {
	const point = Point.of(x, 500);
	return point.x * 1000 + point.y;
};

/**
 * @param {i32} x both
 * @returns {i32} what the two of one name give
 */
const beside = (x) => {
	const point = Point.diagonal(x);
	return Point.sum(point) + point.sum();
};

/**
 * @param {i32} n a number
 * @returns {string} what is left out, and what is not
 */
const described = (n) =>
	`${Point.label("a")}${Point.label("b", 2)}${Point.total(1, n, 3)}${Point.descend(n)}`;

/**
 * @param {i32} n a number
 * @returns {i32} what was taken
 */
const left = (n) => {
	const point = Point.of(n, 1);
	return Point.take(point);
};

/**
 * @param {string} first some letters
 * @param {string} second some more
 * @returns {string} the longer list, the first letter
 */
const longest = (first, second) => {
	const one = [first, first];
	const other = [second];
	const found = Point.longer(one, other);
	return `${found[0]}${found.length}`;
};

/**
 * @param {i32} n a number
 * @returns {i32} a point's x, moved twice
 */
const bumped = (n) => {
	/** @type {Mutable<Point>} */
	const point = Point.of(n, 0);
	Point.move(point);
	Point.move(point, 10);
	return point.x;
};

/**
 * @param {i32} n a number
 * @returns {i32} what a closure called once answers
 */
const finished = (n) => Point.finish((value) => value * n, 5);

/**
 * @param {i32} n a number
 * @returns {string} what a class has of its base, and what is its own
 */
const inherited = (n) => {
	const corner = Corner.diagonal(n);
	const point = Point.diagonal(n);
	return `${corner.y} ${point.y} ${Corner.sum(corner)}`;
};

/**
 * @param {i32} n a number
 * @returns {string} what other files' classes give
 */
const imported = (n) => {
	const base = Base.twice(n);
	const other = Square.twice(n + 1);
	const square = new Square(n);
	return `${base.grown(1)} ${other.size} ${Square.area(square)} ${Base.kind()} ${Square.kind()}`;
};

/**
 * @param {i32} n a number
 * @returns {i32} what a file required as it runs gives
 */
const late = (n) => {
	const { Square } = require("./files/static-shapes");

	const square = Square.twice(n);
	return square.size;
};

/**
 * @param {i32} n a number
 * @returns {string} what a generic class's factory makes, for two types
 */
const paired = (n) => {
	const numbers = Pair.of(n, 2);
	const texts = Pair.of("a", "b");
	return `${numbers.left + numbers.right}${texts.left}${texts.right}`;
};

/**
 * @param {string} name a name
 * @returns {string} what each side of a choice gives
 */
const paths = (name) =>
	name === "x" ? Point.label(name, 3) : Corner.label(name);

/**
 * @param {i32} n a number
 * @returns {i32} what it gives as a value
 */
const value = (n) => {
	const clamp = Point.clamp;
	return clamp(n * 100) + clamp(n);
};

/**
 * @param {i32} n a number
 * @returns {i32} what a list's method makes of it
 */
const listed = (n) => {
	/** @type {i32[]} */
	const list = [n, n * 100];
	const clamped = list.map(Point.clamp);
	return clamped[0] + clamped[1];
};

/**
 * @param {i32} n a number
 * @returns {i32} what a closure calls it with
 */
const closed = (n) => {
	/**
	 * @param {i32} by how much
	 * @returns {i32} it more, clamped
	 */
	const add = (by) => Point.clamp(n + by);
	return add(1) + add(1000);
};

/**
 * @param {i32} n a number
 * @returns {i32} how many it made, each freed
 */
const counted = (n) => {
	let sum = 0;
	for (let i = 0; i < n; i++) {
		const point = Point.of(i, i);
		sum += point.sum();
	}
	return sum;
};

/**
 * @param {i32} n a number
 * @returns {string} what it throws
 */
const caught = (n) => {
	try {
		return `${Point.checked(n)}`;
	} catch (err) {
		return /** @type {Error} */ (err).message;
	}
};

/**
 * @param {i32} n a number
 * @returns {string} what it throws, what it took and made freed
 */
const spilled = (n) => {
	try {
		return `${Point.drained([1, 2, n])}`;
	} catch (err) {
		return /** @type {Error} */ (err).message;
	}
};

/**
 * @param {i32} n which
 * @returns {i32} what the file's loading made
 */
const loaded = (n) => LOADED[0] * 10 + LOADED[n];

/**
 * @param {i32} n a number
 * @returns {i32} what a list of made ones holds
 */
const held = (n) => {
	/** @type {Point[]} */
	const points = [Point.of(n, 1), Point.diagonal(n)];
	let sum = 0;
	for (const point of points) sum += Point.sum(point);
	return sum;
};

module.exports = {
	beside,
	bumped,
	caught,
	closed,
	counted,
	described,
	exported: Point.clamp,
	finished,
	held,
	imported,
	inherited,
	late,
	left,
	listed,
	loaded,
	longest,
	made,
	paired,
	paths,
	spilled,
	value
};
