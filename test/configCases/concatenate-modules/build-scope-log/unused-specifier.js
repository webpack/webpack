import { target } from "./unused-target";

// only an unused export reads `target`, so its import is written as `var target;`
export function unusedReader() {
	return target;
}

export const kept = String("kept");
