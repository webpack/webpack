function search(array, value, start) {
	var size = array.length;
	start = +start || 0;
	start = (start > 0 || -1) * Math.floor(Math.abs(start));
	if (start < 0) {
		start += size;
		if (start < 0) start = 0;
	}
	for (; start < size; ++start) {
		if (start in array && array[start] === value) return start;
	}
	return -1;
}
for (const start of [undefined, NaN, 1, -1, -8, 20, 1.2, { valueOf() { console.log("coerce"); return -2; } }]) {
	console.log(search([1, 2, 3], 2, start));
}
function changed(x, n) {
	x += n;
	if (x < 0) x = 1;
	return x;
}
console.log(changed(-4, 2), changed(1, 2));
