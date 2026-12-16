function isPresent(value) {
	return value != null;
}
function choose(value) {
	if (value == null || isPresent(value)) return true;
	return false;
}
function object(value) {
	return value != null && typeof value === "object" ? true : false;
}
console.log([undefined, 0, false, {}].map(choose));
console.log([undefined, 0, false, {}].map(object));
