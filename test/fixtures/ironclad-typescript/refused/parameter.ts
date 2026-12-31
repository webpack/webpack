// Each error is in `expected.txt`.
import type { i32 } from "../../../../tooling/ironclad/ironclad";

type Named = { name: string };
export const keysOf = (at: i32, from: keyof Named): i32 => at;
export const main = (): i32 => {
	const loose = (value: i32, more: any): i32 => value;
	const chosen: i32 | (string extends "a" ? i32 : string) = 1;
	return keysOf(1, "name") + loose(1, 2);
};
