function scalar(a) {
	if (a) return 1;
	return 2;
}
var input = {
	scalar: function () {
		return 8;
	}
};
with (input) {
	console.log(scalar(0));
}
console.log(scalar(0));
