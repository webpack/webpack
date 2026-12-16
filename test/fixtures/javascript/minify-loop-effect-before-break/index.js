var x = true;
function h(value) {
	console.log(typeof value);
}
a: for (;;) {
	h(function () {
		a: for (;;) for (;;) if (y) break a;
	});
	if (x) break a;
}
a: for (;;) {
	h(
		class {
			static {
				a: for (;;) for (;;) if (y) break a;
			}
		}
	);
	if (x) break a;
}
