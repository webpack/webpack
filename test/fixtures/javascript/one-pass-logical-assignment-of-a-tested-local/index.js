var log = [];
function make(name) {
	log.push(name);
	return name;
}
function missing(value) {
	if (!value) value = make("missing");
	return value;
}
function present(value) {
	if (value) {
		value = value.inner;
	}
	return value;
}
function nullish(value) {
	if (value == null) value = make("nullish");
	return value;
}
function inExpression(value) {
	log.push(value || (value = make("expression")));
	return value;
}
function operand(value, other) {
	return (value || (value = make(other))) || other;
}
function tested(value) {
	return value && (value = make("tested")) ? value : "none";
}
function looped(count) {
	var total;
	for (var i = 0; i < count; i++) if (total == null) total = make(i);
	return total;
}
console.log(
	missing(0),
	missing("kept"),
	present({ inner: 1 }),
	present(null),
	nullish(undefined),
	nullish(false),
	inExpression(""),
	operand(0, "other"),
	tested(1),
	tested(0),
	looped(3),
	log
);
