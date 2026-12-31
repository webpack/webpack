import type { i32, f64, Borrowed } from "../../../../../tooling/ironclad/ironclad";

export enum Color {
	Red,
	Green = 4,
	Blue = Green << 1,
	All = Red | Green | Blue
}
export const enum Word {
	Yes = "yes",
	No = "no"
}
export interface Pair<T> {
	first: T;
	second: T;
}
export type Pairs = Pair<i32>;
export class Box {
	constructor(public value: i32) {}
	grown(by: i32): i32 {
		return this.value + by;
	}
}
export namespace Limits {
	export type Limit = i32;
	export const low: i32 = 2;
	export const high = (3 + 4) * 2;
}
export default function half(a: f64): f64 {
	return a / 2;
}
export const SIZE = 12;
const inner = (a: i32): i32 => a - 1;
export { inner as less };
export const valueOf = (box: Borrowed<Box>): i32 => box.value;
