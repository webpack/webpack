// A function declared once and called once, returning one value, prints as
// that value where the edits after printing leave the call.
var log = [];
var count = 0;
function held() {
	return "held";
}
function negated(value) {
	return !value;
}
function nullish(value) {
	return value == null ? void 0 : value;
}
function tail(flag) {
	return flag ? void 5 : 5;
}
function bumped() {
	return ++count;
}
function shadowed(flag) {
	var count = 5;
	return flag ? count : bumped();
}
function recursive(n) {
	return n < 2 ? 1 : n * recursive(n - 1);
}
function counted() {
	return arguments.length;
}
function folded(value) {
	return value * 2;
}
log.push(held(), negated({}), nullish(null), tail(true), shadowed(0), count);
log.push(recursive(4), recursive(3), counted(1, 2), typeof folded);
console.log(log.join());
