import type {
	Borrowed,
	Mutable
} from "../../../../../tooling/ironclad/ironclad";

export class Chain<T> {
	readonly value: T;
	readonly next: Chain<T> | undefined;
	constructor(value: T, next?: Chain<T>) {
		this.value = value;
		this.next = next;
	}
	depth(): number {
		return this.next === undefined ? 1 : 1 + this.next.depth();
	}
}

export const mapped = <T, R>(list: Borrowed<T[]>, fn: (item: T) => R): R[] => {
	const out: Mutable<R[]> = [];
	for (const item of list) out.push(fn(item));
	return out;
};
