var values = [3, "4", { valueOf: function () { return 5; } }, null, undefined];
for (var i = 0; i < values.length; i++) {
	var x = values[i];
	console.log(x * 1 * 2, 2 - x * 1, (x / 1) % 3, x * 1 + 2, (x * 1) ** 2);
}
try {
	var big = 2n;
	console.log(big * 1 * 2);
} catch (error) {
	console.log(error.constructor.name);
}
