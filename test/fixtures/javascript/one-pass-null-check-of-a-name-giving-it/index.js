function defined(value) {
	return value != null && value;
}
function missing(value) {
	return value == null || value;
}
function written(value) {
	return value !== null && value !== undefined ? value : false;
}
function strict(value) {
	return null !== value && undefined !== value && value;
}
function nested(value, other) {
	return other || (value != null && value);
}
function tested(value) {
	return (value != null && value) ? "yes" : "no";
}
var values = [null, undefined, 0, "", "set", 2];
console.log(
	values.map(defined),
	values.map(missing),
	values.map(written),
	values.map(strict),
	values.map((value) => nested(value, 0)),
	values.map(tested)
);
