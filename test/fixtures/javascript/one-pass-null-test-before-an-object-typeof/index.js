function isObject(value) {
	return value !== null && typeof value === "object";
}
function loose(value) {
	return null != value && "object" == typeof value;
}
function notObject(value) {
	return value === null || typeof value !== "object";
}
function tested(value) {
	if (value !== null && typeof value === "object") return "object";
	return "other";
}
function read(value) {
	return value !== null && typeof value === "object" && value.key;
}
function other(value, second) {
	return second !== null && typeof value === "object";
}
var values = [null, undefined, 0, "", {}, { key: 1 }, [], function () {}];
console.log(
	values.map(isObject),
	values.map(loose),
	values.map(notObject),
	values.map(tested),
	values.map(read),
	other({}, null)
);
