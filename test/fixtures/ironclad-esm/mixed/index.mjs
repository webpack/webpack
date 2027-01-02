import { basename } from "path";
import named, { given } from "./common.cjs";
import * as counter from "./counter.mjs";
import first, { add, size, total } from "./counter.mjs";

export * from "./counter.mjs";

/**
 * @returns {unknown[]} what plain code reads of a file of both kinds
 */
export const run = () => {
	add(3);
	const before = total;
	counter.add(4);
	return [
		before,
		total,
		counter.total,
		size([1, 2]),
		first([1]).name,
		first.name,
		named.given,
		given,
		basename("/a/b"),
		Object.keys(counter),
		typeof import.meta.url,
		ready
	].map((value) => value);
};

const ready = await Promise.resolve(5);
