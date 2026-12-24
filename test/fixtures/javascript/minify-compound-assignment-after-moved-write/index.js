var log = [];
function get(value) {
	log.push(value);
	return value;
}
function copied(x, y) {
	y = x;
	x = y;
	y += x;
	return [x, y];
}
function called(x, y) {
	y = get(4);
	x = get(y);
	y += x;
	return [x, y];
}
function chosen(x, y) {
	y = x + 1;
	x = y != null ? y : 1;
	y -= x;
	return [x, y];
}
console.log(copied(2, 3), called(2, 3), chosen(5, 9), log);
