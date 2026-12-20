function run(count) {
	if (count <= 0) return;
	"\u00e9".charAt(0);
}
run(1);
run(0);
console.log("done");

var ticks = 2;
console.log(
	!function () {
		if (ticks-- <= 0) return;
		"x".charAt(0);
	}(),
	ticks
);
