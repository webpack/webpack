import { start } from "./counter";
import { wrap } from "./helpers";

const doubled = [1, start].map((value) => value * 2);
const label = "acyclic label";

export function describe() {
	return wrap(label) + doubled.join();
}

export function other() {
	return wrap("other");
}
