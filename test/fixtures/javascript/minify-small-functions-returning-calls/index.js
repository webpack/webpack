function log(value) {
	console.log(value);
}
function call(f) {
	return f(1);
}
function same(value) {
	return value;
}
function inner() {
	same;
	return call((x) => same(x));
}
function outer() {
	return inner();
}
log(outer());
