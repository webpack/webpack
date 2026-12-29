/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Generators, `Iterator` and its helpers.
 */

/**
 * @param {string[]} log what happened
 * @param {number} count how many it gives
 * @returns {Iterator<number>} an iterator that says what is done with it
 */
const logged = (log, count) => {
	let i = 0;
	return {
		__proto__: Iterator.prototype,
		next() {
			log.push("next");
			return i < count ? { value: i++, done: false } : { value: 0, done: true };
		},
		return() {
			log.push("return");
			return {};
		}
	};
};

exports.helpers = () => [
	[1, 2, 3]
		.values()
		.map((item, i) => item * i)
		.toArray(),
	[1, 2, 3]
		.values()
		.filter((item) => item % 2)
		.toArray(),
	[1, 2, 3].values().take(2).toArray(),
	[1, 2, 3].values().drop(2).toArray(),
	[1, 2]
		.values()
		.flatMap((item) => [item, item])
		.toArray(),
	[1, 2].values().reduce((a, b) => a + b),
	[1, 2].values().some((item) => item === 2),
	[1, 2].values().every((item) => item === 2),
	[1, 2].values().find((item) => item === 2)
];

exports.closing = () => {
	const log = [];
	const take = logged(log, 5).take(1);
	log.push(take.next().value, take.next().done, take.next().done);
	logged(log, 5).find((item) => item === 1);
	const mapped = logged(log, 5).map(() => {
		throw new Error("no");
	});
	try {
		mapped.next();
	} catch (error) {
		log.push(error.message);
	}
	const kept = logged(log, 2).filter(() => true);
	kept.return();
	log.push(kept.next().done);
	for (const item of logged(log, 5)) if (item === 1) break;
	const [first] = logged(log, 5);
	log.push(first);
	return log;
};

exports.from = () => [
	Iterator.from("ab").toArray(),
	Iterator.from({
		next() {
			return { done: true };
		}
	}).toArray(),
	Iterator.from([1]) instanceof Iterator
];

exports.refused = () => {
	const names = [];
	for (const run of [
		() => new Iterator(),
		() => Iterator(),
		() => [].values().take(-1),
		() => [].values().take(NaN),
		() => [].values().map(1),
		() => [].values().reduce((a) => a),
		() => Iterator.from(5),
		() =>
			[1]
				.values()
				.flatMap(() => "x")
				.next()
	]) {
		try {
			run();
			names.push("none");
		} catch (error) {
			names.push(error.name);
		}
	}
	return names;
};

/**
 * @param {string[]} log what happened
 * @returns {Generator<number, string, string>} a generator
 */
function* steps(log) {
	try {
		log.push(yield 1);
		log.push(yield 2);
		return "end";
	} finally {
		log.push("finally");
		yield 3;
	}
}

exports.generators = () => {
	const log = [];
	const first = steps(log);
	const results = [first.next("a"), first.next("b"), first.return("r")];
	results.push(first.next(), first.next(), first.return("late"));
	const second = steps(log);
	results.push(second.next());
	try {
		results.push(second.throw(new Error("t")), second.next());
	} catch (error) {
		results.push(error.message);
	}
	return [results, log];
};

exports.delegation = () => {
	function* inner() {
		const got = yield "a";
		return `got ${got}`;
	}
	function* outer() {
		const result = yield* inner();
		yield result;
		yield* [1, 2];
	}
	const generator = outer();
	generator.next();
	return [generator.next("x"), [...generator]];
};

exports.running = () => {
	const generator = (function* () {
		generator.next();
		yield 1;
	})();
	generator.next();
};

exports.tags = () => [
	Object.prototype.toString.call((function* () {})()),
	Object.prototype.toString.call([].values().map(() => 0)),
	Object.prototype.toString.call(new Map().keys()),
	Object.prototype.toString.call(new Set().keys()),
	Object.prototype.toString.call(Iterator.prototype)
];

exports.subclass = () => {
	class Counter extends Iterator {
		constructor() {
			super();
			this.count = 0;
		}

		next() {
			return { value: this.count, done: this.count++ > 3 };
		}
	}
	return [...new Counter().drop(1)];
};
