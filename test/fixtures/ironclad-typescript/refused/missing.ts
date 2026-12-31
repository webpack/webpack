import type { i32 } from "../../../../tooling/ironclad/ironclad";

export const untyped = (at: i32, by) => at + by;
export const wrong = (at: i32): string => at;
export class Point {
	constructor(public x: i32) {}
}
export function half(at: i32): i32 {
	const text: string = "a";
	return text;
}
