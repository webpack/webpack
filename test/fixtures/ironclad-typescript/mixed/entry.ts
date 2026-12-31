import total, { calls, gcd, Point, SCALE } from "./strict.ts";
import * as strict from "./strict.ts";
import { twice } from "./plain.js";

export const run = () => [
	gcd(12, 18),
	total(new Point(1, 2)),
	SCALE,
	calls(5),
	strict.gcd(4, 6),
	twice(4)
];
export const wrong = () => {
	try {
		(gcd as (a: unknown, b: number) => number)("a", 1);
	} catch (err) {
		return (err as Error).name;
	}
	return "";
};
