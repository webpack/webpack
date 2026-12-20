function first() {
	return { value(a, b) { return a + b; } };
}
function second() {
	return { value(a, b) { return a - b; } };
}
console.log(first().value(1, 2), second().value(5, 3));
console.log(({ value() { return 3; } }).value());
