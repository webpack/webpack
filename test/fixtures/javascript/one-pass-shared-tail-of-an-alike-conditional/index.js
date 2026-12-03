var log = [];
function a(value) {
	log.push(value);
	return value;
}
function pick(first, second) {
	return a(first) ? a(9) : a(second) ? a(9) : a(9);
}
function nested(first, second) {
	return a(first) ? (a(second) ? log.length : log.length) : log.length;
}
console.log(pick(1, 0), pick(0, 1), pick(0, 0), nested(1, 0), nested(0, 1), log);
