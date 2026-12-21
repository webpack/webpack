// A module reading its own id is never concatenated.
export const id = __webpack_module__.id;

export function declared(value) {
	return value + 5;
}
export function rewritten() {
	return 1;
}
export function rewrite() {
	rewritten = function () {
		return this === undefined ? "bare" : "receiver";
	};
}
