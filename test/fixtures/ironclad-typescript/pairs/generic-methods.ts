import type { Borrowed, Mutable } from "../../../../tooling/ironclad/ironclad";

class List<T> {
	items: T[] = [];
	add(item: T): void {
		this.items.push(item);
	}
	map<R>(fn: (item: T) => R): List<R> {
		const list: Mutable<List<R>> = new List();
		for (const item of this.items) list.add(fn(item));
		return list;
	}
}

class Shape {
	constructor(readonly size: number) {}
	read<R>(fn: (size: number) => R): R {
		return fn(this.size);
	}
}

class Square extends Shape {
	override read<R>(fn: (size: number) => R): R {
		return fn(this.size * this.size);
	}
}

const area = (shape: Borrowed<Shape>): number => shape.read((size) => size);

const main = (): number => {
	const list: Mutable<List<number>> = new List();
	list.add(1);
	list.add(20);
	const texts = list.map((item) => `${item}`);
	const word = new Square(2).read((size) => `<${size}>`);
	return (
		texts.items[1].length * 1000 +
		area(new Square(3)) * 100 +
		area(new Shape(3)) * 10 +
		word.length
	);
};

export { main };
