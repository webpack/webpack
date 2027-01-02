import type { Borrowed, i32 } from "../../../../tooling/ironclad/ironclad";

export let total = 0;

export const add = (value: number): void => {
	total += [value].map((each) => each)[0];
};

export const size = (list: Borrowed<i32[]>): i32 => list.length;
