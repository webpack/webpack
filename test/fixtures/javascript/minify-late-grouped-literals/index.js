function report() {
	var first = 1, second = 2, third;
	console.log(first, second, typeof third);
}
function changed(input) {
	var a = 3, b = 4;
	if (input) a++;
	console.log(a, b);
}
report();
changed(true);
changed(false);
