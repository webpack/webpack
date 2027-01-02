import { even } from "./cycle.mjs";

// Runs before the file that imports it does, whose functions are there already.
export const early = [even(0)];

export function odd(value) {
	return value === 0 ? "odd" : even(value - 1);
}
