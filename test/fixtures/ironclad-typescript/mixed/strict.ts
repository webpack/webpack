/** @ironclad strict */
import type {
	i32,
	f64,
	Borrowed,
	Mutable
} from "../../../../tooling/ironclad/ironclad";
import { shown } from "./dynamic.ts";

export enum Level {
	Low = 1,
	High
}
export const SCALE: f64 = 2;
export class Point {
	constructor(
		public x: i32,
		public y: i32
	) {}
	sum(): i32 {
		return this.x + this.y;
	}
}
export const gcd = (left: i32, right: i32): i32 => {
	let a: Mutable<i32> = left;
	let b: Mutable<i32> = right;
	while (b !== 0) {
		const t = b;
		b = a % b;
		a = t;
	}
	return a;
};
const total = (point: Borrowed<Point>): i32 => point.sum();
export default total;
export const calls = (at: i32): string => shown(at);
