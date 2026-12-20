var c = 1;
var calls = [];
function log(name) {
	calls.push(name);
}
function run(x) {
	function empty() {}
	x >= 0 && empty(((c = 0), 0));
	x || empty((c = 2));
	x ? empty((c = 3)) : 0;
	x && empty((log("a"), log("b")));
	x && empty(x > 1 ? log("c") : log("d"));
	return c;
}
console.log(run(0), run(2), calls);
