function looped(x) {
	return [typeof d, typeof e, x];
	for (var d in x) {
		var e;
	}
	var d = 2;
}
function twice(x) {
	return [typeof d, x];
	var d = 1;
	var d = 2;
}
function pattern(x) {
	return x;
	var { a } = x;
}
console.log(looped(1), twice(2), pattern(3));
