function typed(a, b) {
	return typeof a + ("in " + b);
}
function called(a, b) {
	return typeof a() + ("in " + b());
}
function joined(a, b) {
	return a + " is " + ("in " + b);
}
function quoted(a, b) {
	return a + 'say "' + ("it's " + b);
}
function spine(a, b, c) {
	return typeof a + ("in " + b + "!" + c);
}
function nested(a, b) {
	return typeof a + ("in " + (b + 1));
}
function template(a, b) {
	return `<${a}>` + ("in " + b);
}
function empty(a, b) {
	return typeof a + ("" + b + 1);
}
function joinedTemplate(a, b) {
	return `<${a}` + ">" + ("in " + b);
}
console.log(empty(1, 2), joinedTemplate(1, 2));
console.log(typed(1, 2), called(f, f), joined(1, 2), quoted(1, 2));
console.log(spine(1, 2, 3), nested(1, 2), template(1, 2));
function f() {}
