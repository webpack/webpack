import type { Borrowed, i32 } from "../../../../tooling/ironclad/ironclad";
import { add, total } from "./state-kept";

const size = (list: Borrowed<i32[]>): i32 => list.length;

export const run = (): unknown[] => {
	add(1);
	const before = total;
	add(2);
	return [before, total, size([1])].map((each) => each);
};
