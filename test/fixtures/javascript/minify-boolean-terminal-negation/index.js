export function and(left, right) {
	return !!(left.value && !right.value);
}
export function or(left, right) {
	return !!(left.value || !right.value);
}
export function single(left, right) {
	return !(left.value && right.value);
}
