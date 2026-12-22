import { base, setBase } from "./base.js";
export function power(exponent) {
	return Math.pow(base, exponent);
}
export function captured(exponent) {
	setBase({ valueOf() { exponent = 4; return 2; } });
	return Math.pow(base, exponent);
}
export function early(first = Math.pow(base, later), later = 3) {
	return first;
}
export function effectful(getExponent) {
	return Math.pow(base, getExponent());
}

export function asString(exponent) {
	return Math.pow(base, exponent).toString();
}
