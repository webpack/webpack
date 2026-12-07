function summed(test, flag, value, size) {
	return (test ? function (p) { if (flag) return; return p; }(value) : new Array()) * size;
}

function compared(test, flag, value, limit) {
	return (test ? function (p) { if (flag) return; return p; }(value) : new Array()) < limit;
}

function flagged(test, flag, value, other) {
	return !!(test ? function (p) { if (flag) return; return p; }(value) : other);
}

(function (input) {
	console.log(
		summed(input[0], input[1], input[2], input[3]),
		compared(input[0], input[1], input[2], input[3]),
		flagged(input[0], input[1], input[2], input[1])
	);
})([1, 0, 2, 3]);
