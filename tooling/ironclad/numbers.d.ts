/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

// The compiler's number types, written in JSDoc as `@import { i32 } from
// ".../tooling/ironclad/numbers"`. TypeScript reads each as what it holds on
// Node.js; ironclad's checker reads the name and compiles it to that width.

export type i8 = number;
export type i16 = number;
export type i32 = number;
export type i64 = bigint;
// An `i32` that is never `0`, Rust's `NonZero`: `NonZeroI32 | null` keeps `0` for `null`.
export type NonZeroI32 = number;
export type u8 = number;
export type u16 = number;
export type u32 = number;
export type u64 = bigint;
export type isize = number;
export type usize = number;
export type f32 = number;
export type f64 = number;
