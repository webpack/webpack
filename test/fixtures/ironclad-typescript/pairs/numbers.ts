import type { i32, f64 } from "../../../../tooling/ironclad/ironclad";

const LIMIT: i32 = 10;
/** @param {string} a says nothing: a comment types nothing here */
export const twice = (a: i32): i32 => a * 2;
function clamp(value: i32, low: i32 = 0, high?: i32): i32 {
	const top = high === undefined ? LIMIT : high;
	return value < low ? low : value > top ? top : value;
}
const mean = (values: f64[]): f64 => {
	let total: f64 = 0,
		count: i32 = 0;
	for (const value of values) {
		total += value;
		count++;
	}
	return total / count;
};
export const main = (): f64 =>
	twice(3) + clamp(40) + clamp(-3, 1, 5) + mean([1, 2.5, 4]);
