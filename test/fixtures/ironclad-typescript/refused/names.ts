import type { i32 } from "../../../../tooling/ironclad/ironclad";

type Loose = any;
type Other<T> = { [K in keyof T]: i32 };
export const one = (at: i32, from: Loose): i32 => at;
export const two = (at: Missing): i32 => 1;
export const three = (at: Other<{ a: i32 }>): i32 => 1;
