function scale(x) {
	console.log(x * 2.25 * 1);
}
scale(2);
scale({ valueOf: function () { console.log("convert"); return 4; } });
try {
	scale(1n);
} catch (error) {
	console.log(error.name, error.message);
}
