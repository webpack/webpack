var calls = [];
function make(value) {
	calls.push(value);
	return value;
}
function same(value) {
	if (value) return value;
	value = make("same");
	return value;
}
function constant(value) {
	if (value) return 1;
	value = make("constant");
	return value;
}
function member(value) {
	if (value) return value.key;
	value = make({ key: "member" });
	return value.key;
}
function negated(value) {
	if (!value) return value;
	value = make("negated");
	return value;
}
console.log(
	same(0),
	same(2),
	constant(0),
	constant(3),
	member(null),
	member({ key: "given" }),
	negated(0),
	negated(4),
	calls
);
