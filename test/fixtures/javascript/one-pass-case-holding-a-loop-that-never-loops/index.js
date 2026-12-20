var calls = 0;
function f() {
	calls++;
	return 1;
}
function run(x) {
	switch (x) {
		case 1: {
			for (var b = 5; f() && 0; );
		}
	}
	return [b, calls];
}
console.log(run(1), run(2));
