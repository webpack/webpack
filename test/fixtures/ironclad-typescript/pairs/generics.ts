import type {
	Borrowed,
	Mutable,
	MutablyBorrowed
} from "../../../../tooling/ironclad/ironclad";
import { Chain, mapped } from "./files/chain.ts";

type Compare<T> = (a: T, b: T) => boolean;

const first = <T>(list: Borrowed<T[]>): T | undefined =>
	list.length > 0 ? list[0] : undefined;

function best<T>(list: Borrowed<T[]>, isBetter: Compare<T>): number {
	let at = 0;
	for (let i = 1; i < list.length; i++) {
		if (isBetter(list[i], list[at])) at = i;
	}
	return at;
}

const lengthOf = <T extends { length: number }>(value: Borrowed<T>): number =>
	value.length;

class Stack<T> {
	private items: T[] = [];
	push(item: T): void {
		this.items.push(item);
	}
	pop(): T | undefined {
		return this.items.pop();
	}
	get size(): number {
		return this.items.length;
	}
}

const fill = (stack: MutablyBorrowed<Stack<number>>): void => {
	stack.push(1.5);
	stack.push(2);
};

const main = (): number => {
	const one: Mutable<Stack<number>> = new Stack();
	fill(one);
	const words: Mutable<Stack<string>> = new Stack<string>();
	words.push("word");
	const word = words.pop();
	const top = one.pop();
	const found = first(["ab", "c"]);
	const chain = new Chain<string>("a", new Chain<string>("b"));
	return (
		(word === undefined ? 0 : word.length) * 1000 +
		(top === undefined ? 0 : top) * 100 +
		one.size * 10 +
		best([1, 5, 3], (a, b) => a > b) +
		lengthOf("abc") +
		lengthOf([1]) +
		(found === undefined ? 0 : found.length) +
		mapped([1, 2], (n) => `${n}`).length +
		chain.depth()
	);
};

export { main };
