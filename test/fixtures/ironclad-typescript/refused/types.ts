import type { i32, Mutable } from "../../../../tooling/ironclad/ironclad";

export const one = (at: i32, from: any): i32 => at;
export const two = (at: i32, from: { [K in "a" | "b"]: i32 }): i32 => at;
export const three = (at: i32): unknown => at;
export const four = (
	at: i32,
	from: `a${string}`
): i32 => at;
class Held {
	some: object = {};
}
export const five = (at: i32): i32 => {
	const held = new Held();
	const list: Mutable<symbol[]> = [];
	return at;
};
