/** @ironclad dynamic */

"use strict";

// What strict code cannot allow where Node.js would go on: each throws a
// `TypeError`, and leaves both sides as they were. Run compiled alone.

const { eachWord, lend, maybe, sumOf } = require("../files/functions");
const { half, next } = require("../files/drops");
const { halve, pick, sum, turn } = require("../files/lists");
const {
	Path,
	Point,
	areaOf,
	copyTo,
	keptOrigin,
	makeShape,
	through
} = require("../files/instances");

const garbage = () => {
	const kept = [];
	for (let i = 0; i < 200; i++) kept.push({ i });
	return kept.length;
};
const pathOf = (...points) => {
	const path = new Path("a path");
	for (const point of points) path.add(point);
	return path;
};

exports.run = () =>
	[
		// A function that does not fit.
		() => sumOf(1, 2),
		() => sumOf((value) => value / 2, 2),
		() => sumOf(undefined, 2),
		() => eachWord("a", () => undefined),
		() => maybe(() => 1),
		// A strict function called after the call it was lent for.
		() => {
			let kept;
			lend((run) => {
				if (kept === undefined) kept = run;
				return 1;
			}, 1);
			return kept(1);
		},
		() => lend((run) => run("a"), 1),
		// An instance that does not fit.
		() => copyTo(new Point(1), {}),
		() => areaOf(new Point(1)),
		() => through(undefined),
		() => Point.prototype.move.call(new Path("a"), 1),
		() => Point.prototype.move.call(Object.create(new Point(1)), 1),
		() => new Point(1.5),
		// Strict code owns it already.
		() => {
			const point = new Point(1);
			const path = pathOf(point);
			garbage();
			return path.add(point);
		},
		() => {
			const point = new Point(1);
			pathOf(point).fill(() => point, 1);
		},
		() => through(keptOrigin()),
		// A strict function up the stack is using it.
		() => {
			const path = pathOf(new Point(1), new Point(2));
			path.each(() => path.clear());
		},
		() => {
			const path = pathOf(new Point(1));
			path.each(() => path.add(new Point(2)));
		},
		() => {
			const path = pathOf(new Point(1));
			path.each((point) => point.move(1));
		},
		() => {
			const path = pathOf(new Point(1));
			path.each(() => {
				path.origin = new Point(3);
			});
		},
		() => {
			const path = new Path("a path");
			path.fill(() => path.origin, 1);
		},
		() => {
			const point = new Point(1);
			copyTo(point, point);
		},
		() => {
			const path = new Path("a path");
			const holder = new Path("holder");
			path.each(() => holder.each(() => through(path.origin)));
		},
		// What a class of a strict file is not.
		() => {
			const point = new Point(1);
			delete point.x;
		},
		() => Object.freeze(new Point(1)),
		() => Object.defineProperty(new Point(1), "x", { get: () => 1 }),
		() => {
			new Point(1).x = "a";
		},
		() => {
			new Point(1).x = 1.5;
		},
		() => new Path("a path").points,
		() => {
			new Path("a path").points = [];
		},
		() => JSON.stringify(new Path("a path")),
		() => new (class Own extends Point {})(1),
		// What is no 64-bit integer.
		() => next(1),
		() => next(9223372036854775808n),
		() => half(-1n),
		// Arrays, of which strict code has a copy.
		() => sum({ length: 1, 0: 1 }),
		() => sum([1, "2"]),
		() => pick([1], () => true),
		() => halve([1, -0], 2),
		() => {
			const words = ["one", "two"];
			pick(words, () => {
				words.push("three");
				return words.length > 5;
			});
		},
		() => turn([1], new Int32Array(1)),
		() => {
			const bytes = new Uint8Array(4);
			turn(bytes, new Int32Array(bytes.buffer));
		},
		// And everything still works.
		() => {
			const path = pathOf(new Point(5));
			const shape = makeShape("box");
			garbage();
			return `${path.first()} ${areaOf(shape)} ${keptOrigin().name}`;
		}
	].map((call) => {
		try {
			return String(call());
		} catch (err) {
			return `${err.name}: ${err.message}`;
		}
	});
