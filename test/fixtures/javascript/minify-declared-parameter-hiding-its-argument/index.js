function print() {
	var parts = 0;
	console.log(0);
}
function call(f) {
	f(1);
}
function wrap(x) {
	return { b: x };
}
function first(x) {
	return second(x, { b: x });
}
function second(item, e) {
	let value = wrap(e);
	call(() => value);
}
print(first());
