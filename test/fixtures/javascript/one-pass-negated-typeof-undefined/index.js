function before(value) {
	return !(typeof value < "u");
}
function after(value) {
	return !(typeof value > "u");
}
function spelled(value) {
	return !(typeof value == "undefined");
}
function member(value) {
	if (!(typeof value.key < "u")) return "missing";
	return "set";
}
function undeclared() {
	return !(typeof notDeclaredAnywhere < "u");
}
console.log(
	before(),
	before(0),
	after(),
	after(null),
	spelled(void 0),
	spelled(""),
	member({}),
	member({ key: 1 }),
	undeclared()
);
