function empty() {}
function show(value) {
	console.log(JSON.stringify(value));
	return value;
}
function either(values) {
	show(empty(...values) || 0);
}
either([1, 2]);
either([]);
function returned(values) {
	return empty(...values, ...values) || values;
}
show(returned([3]));
show(returned(["a"]));
function twice(values) {
	var value = (function () {})(...values) || 2;
	return [value, value];
}
show(twice([4]));
show(twice([5, 6]));
function called(values) {
	show((show("read"), empty(show("argument"), ...values)) || show("right"));
}
called([7]);
called([]);
function negated(values) {
	show(!(empty(...values) || 0));
}
negated([8]);
negated([]);
