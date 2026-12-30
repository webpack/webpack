"use strict";

// Dynamic code holds instances of strict classes, which are freed once neither side has them.

const {
	Box,
	Counter,
	Holder,
	Path,
	Point,
	Shape,
	Square,
	areaOf,
	copyTo,
	keptOrigin,
	makePoint,
	makeShape,
	moveKept,
	through
} = require("./files/instances");

const garbage = () => {
	const kept = [];
	for (let i = 0; i < 200; i++) kept.push({ text: `garbage ${i}` });
	return kept.length;
};

exports.made = () => {
	const point = new Point(3, 4, "own");
	return [
		point.x,
		point.y,
		point.name,
		point.length,
		point.move(1),
		point.move(1, 5),
		point.x,
		point.y,
		`${point}`,
		String(new Point(1)),
		point instanceof Point,
		point instanceof Path,
		point.constructor === Point,
		makePoint(7) instanceof Point,
		typeof point,
		Point.name,
		Point.length
	];
};
exports.reflected = () => {
	const point = new Point(3, 4, "own");
	const path = new Path("a path");
	return [
		Object.keys(point),
		JSON.stringify(point),
		{ ...point },
		Object.entries(point),
		"x" in point,
		"z" in point,
		"length" in point,
		Object.prototype.hasOwnProperty.call(point, "length"),
		Object.getOwnPropertyDescriptor(point, "x"),
		Object.keys(path),
		path.size,
		path.end,
		Object.getOwnPropertyNames(Point.prototype),
		Object.isFrozen(point),
		Object.isExtensible(point)
	];
};
exports.written = () => {
	const point = new Point(3, 4, "own");
	point.x = 10;
	point.x += 2;
	point.y++;
	point.name = `${"new"} name`;
	point.length = 9;
	const path = new Path("a path");
	path.size = 5;
	path.end = point;
	const same = path.end === point;
	path.end.x = 77;
	path.origin = new Point(5, 5, "other");
	const { origin } = path;
	path.origin = new Point(6, 6, "third");
	path.end = undefined;
	path.size = undefined;
	return [
		point.x,
		point.y,
		point.name,
		same,
		origin.name,
		path.origin.name,
		path.end,
		path.size
	];
};
exports.added = () => {
	const point = new Point(1, 1);
	point.note = "a note";
	point[Symbol.for("tag")] = 1;
	const path = new Path("a path");
	path.add(point);
	garbage();
	return [path.first().note, path.first() === point, Object.keys(path.first())];
};
exports.owned = () => {
	const path = new Path("a path");
	const points = [new Point(1, 1), new Point(2, 2), new Point(3, 3)];
	const counts = points.map((point) => path.add(point));
	garbage();
	points[1].x = 20;
	const seen = [];
	path.each((point, at) => seen.push([point.x, at, points.includes(point)]));
	const last = path.pop();
	const isSame = last === points[2];
	// Both sides let go of the others in turn.
	path.clear();
	garbage();
	return [
		counts,
		seen,
		isSame,
		points.map(String),
		path.pop(),
		path.add(last),
		path.first() === last
	];
};
exports.filled = () => {
	const path = new Path("a path");
	const made = [];
	path.fill((at) => {
		const point = new Point(at, garbage());
		made.push(point);
		return point;
	}, 4);
	const kept = [];
	path.each((point) => kept.push(point));
	return [
		made.map((point) => point.x),
		kept.slice(1).every((point, i) => point === made[i])
	];
};
exports.outlived = () => {
	// The path is gone, and what was read of it stays.
	const { origin } = new Path("gone");
	const first = (() => {
		const path = new Path("gone too");
		path.add(new Point(8, 9, "first"));
		return path.first();
	})();
	garbage();
	return [origin.name, first.name, first.move(1), `${first}`];
};
exports.nested = () => {
	const path = new Path("a path");
	path.add(new Point(1, 1));
	const lengths = [];
	path.each((point) => {
		const other = new Point(3, 4);
		copyTo(point, other);
		lengths.push(
			point.length,
			point.equals(other),
			path.origin.name,
			path.name
		);
	});
	return lengths;
};
exports.passed = () => {
	const point = new Point(1, 2);
	const same = through(point);
	return [same === point, same.x, through(null), point.equals(point)];
};
exports.kept = () => {
	moveKept(3);
	const origin = keptOrigin();
	const before = origin.x;
	moveKept(4);
	origin.y = 6;
	return [
		before,
		origin.x,
		origin === keptOrigin(),
		keptOrigin().y,
		origin.name
	];
};
exports.shared = () => {
	const counter = new Counter(1);
	const holders = [new Holder(counter), new Holder(counter)];
	counter.next();
	holders[0].counter.next();
	garbage();
	return [
		counter.count,
		holders[1].get() === counter,
		holders[0].counter === holders[1].counter,
		new Holder(new Counter(5)).get().next()
	];
};
exports.weak = () => {
	const notes = new WeakMap();
	const path = new Path("a path");
	path.add(new Point(1, 1));
	notes.set(path.first(), "first");
	notes.set(path.origin, "origin");
	garbage();
	const seen = new Set();
	path.each((point) => seen.add(point));
	path.each((point) => seen.add(point));
	return [notes.get(path.first()), notes.get(path.origin), seen.size];
};
exports.families = () => {
	const shapes = ["square", "box", "none"].map(makeShape);
	return [
		shapes.map((shape) => [
			shape.constructor.name,
			shape instanceof Shape,
			shape instanceof Square,
			shape instanceof Box,
			shape.area(),
			shape.describe(),
			areaOf(shape),
			JSON.stringify(shape)
		]),
		new Square(4).area(),
		new Box(2, 3).describe(),
		Object.getPrototypeOf(Square) === Shape,
		Square.length
	];
};
exports.thrown = () => {
	const path = new Path("a path");
	const error = new Error("stop");
	try {
		path.each(() => {
			throw error;
		});
	} catch (err) {
		return [err === error, path.add(new Point(1)), path.origin.move(1)];
	}
	return "nothing";
};
exports.many = () => {
	let sum = 0;
	for (let i = 0; i < 3000; i++) {
		const point = new Point(i, 1);
		point.x++;
		sum += point.x + point.move(1).length;
	}
	return sum;
};
