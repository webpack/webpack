import * as library from "../pairs/files/library";
import type { i32 } from "../../../../tooling/ironclad/ironclad";
export * from "../node/files/plain.js";
namespace Tools {
	export const twice = (a: i32): i32 => a * 2;
}
enum Mixed {
	A,
	B = "b"
}
enum Computed {
	A = Math.min(1, 2)
}
class Base {
	a: i32 = 1;
}
class Child extends Base {
	b: i32 = 2;
	#c = 3;
	d: i32;
	static e = 4;
}
class Shadowed {
	size: i32 = limit;
	constructor(limit: i32) {}
}
const limit: i32 = 1;
export const main = () => library;
