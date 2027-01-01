import type {
	i32,
	f64,
	Borrowed,
	Mutable,
	MutablyBorrowed,
	ReferenceCounted
} from "../../../../tooling/ironclad/ironclad";

interface Point {
	readonly x: i32;
	y: i32;
	label?: string;
}
interface Placed extends Point {
	depth: i32;
}
type Scale = { by: f64; note?: string };
type Id = i32;

abstract class Shape {
	readonly name: string;
	protected sides: i32 = 0;
	constructor(name: string) {
		this.name = name;
	}
	abstract area(): f64;
	describe(): i32 {
		return this.name.length + this.sides;
	}
}
class Square extends Shape {
	constructor(private side: f64) {
		super("square");
		this.sides = 4;
	}
	override area(): f64 {
		return this.side * this.side;
	}
}
class Counter {
	private count: i32 = 0;
	step?: i32;
	add(by: i32): this {
		this.count += by;
		return this;
	}
	get value(): i32 {
		return this.count;
	}
}
const sum = (point: Borrowed<Point>): i32 =>
	point.x + point.y + (point.label === undefined ? 0 : point.label.length);
const deep = (placed: Borrowed<Placed>): i32 => placed.depth + sum(placed);
const move = (point: MutablyBorrowed<Point>, by: Id): void => {
	point.y += by;
};
const areaOf = (shape: Borrowed<Shape>): f64 => shape.area() + shape.describe();
export const main = (): f64 => {
	const point: Mutable<Point> = { x: 1, y: 2, label: "abc" };
	move(point, 5);
	const placed: Placed = { x: 1, y: 1, depth: 7 };
	const square = new Square(1.5);
	const counter: Mutable<ReferenceCounted<Counter>> = new Counter();
	counter.add(2).add(3);
	const scale: Scale = { by: 2 };
	return (
		(sum(point) + deep(placed) + areaOf(square) + counter.value) * scale.by
	);
};
