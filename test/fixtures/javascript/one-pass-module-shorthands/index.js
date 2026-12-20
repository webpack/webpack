import { make } from "./make";
const width = make(1);
const height = make(2);
export function size(depth) {
	return { width: width, height: height, depth: depth, area: width * height };
}
export const named = { make: make, size };
