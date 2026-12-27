function n(f) {
	return f(1);
}
function s(f) {
	return f("p");
}
function b(f) {
	return f(0);
}
function z(f) {
	return f(false);
}
function inf(f) {
	return f(1);
}
function nz(f) {
	return f(-1);
}
console.log(
	n((x) => x + 1),
	s((x) => x + "q"),
	b((x) => x === 0),
	z((x) => x || null),
	inf((x) => x / 0),
	nz((x) => 0 / x)
);
console.log("after");
