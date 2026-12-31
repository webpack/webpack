// An import's own name is no read of it: beside a function that moves to its
// call too, one read once stays as it is, which an alias would only spell again.
import { getA, getB, getC, getD } from "./dep";

export class A extends getA() {}
export class B extends getB() {}
export class C extends getC() {}
export class D extends getD() {}
export const run = (list) => {
	const kept = [];
	function add(value) {
		if (value) kept.push(value);
		return kept.length;
	}
	list.forEach((item) => add(item.value));
	return kept;
};
