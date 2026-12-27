// ordinary written alias option
var calls = 0;
function step() {
	calls++;
	return true;
}
function run(t) {
	if (t) return;
	else {
		var left = 2;
		while (step() && --left > 0) calls += 10;
	}
}
run(true);
observe(calls);
console.log(/*! external barrier */ "after");
