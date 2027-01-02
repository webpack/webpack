import type { Borrowed, i32 } from "../../../../tooling/ironclad/ironclad";
import Unnamed, { Outer as Other } from "./renamed-kept";
import * as passed from "./renamed-passed";

const sum = (one: Borrowed<Other>, other: Borrowed<Unnamed>): i32 =>
	one.n + other.n;

export const main = (): i32 => {
	const one = new Other(3);
	const other = new Unnamed(4);
	const small = new passed.Small(5);
	return sum(one, other) + small.n;
};

export { late } from "./renamed-passed";
