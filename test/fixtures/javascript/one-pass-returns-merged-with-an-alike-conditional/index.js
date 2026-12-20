function noop() {}
function first(t) {
	if (t) return 1;
	return noop() ? 2 : 2;
}
function second(t) {
	if (t) return noop() ? 3 : 3;
	return 4;
}
console.log(first(1), first(0), second(1), second(0));
