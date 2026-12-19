import { value } from "./value";

const local = "shorthand";

export const viaShorthand = { value };
export const viaArrow = () => value;
export const viaBody = () => value + 1;
export const afterComment = [
	// a comment ending in a dot.
	value
];
export const shorthandLocal = local;
