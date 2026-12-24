// The `null` test reading the value moved into it keeps that value's code.
var log = [];
function next(value) {
	log.push("next");
	return value === 1 ? {} : value === 2 ? null : "text";
}
function either(value) {
	value = next(value);
	if (value === null || typeof value !== "object") log.push("other");
	else log.push("object");
}
function both(value) {
	value = next(value);
	if (value !== null && typeof value === "object") log.push("object");
	else log.push("other");
}
function loose(value) {
	value = next(value);
	if (value != null && typeof value === "object") log.push("object");
}
function returned(value) {
	value = next(value);
	return value === null || typeof value !== "object" ? value : 7;
}
function typeFirst(value) {
	value = next(value);
	if (typeof value === "object" && value !== null) log.push("object");
}
[1, 2, 3].forEach(function (value) {
	either(value);
	both(value);
	loose(value);
	typeFirst(value);
	log.push(returned(value));
});
console.log(log.join());
