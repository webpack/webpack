var c = 1;
var calls = [];
function log(name) {
	calls.push(name);
}
function empty() {}
sink(empty);
sink(empty);
function owner(x) {
	function empty() {}
	x >= 0 && empty(((c = 0), 0));
	x || empty((c = 2));
	x ? empty((c = 3)) : 0;
	x && empty((log("a"), log("b")));
	x && empty(x > 1 ? log("c") : log("d"));
	return c;
}
sink(owner);
console.log(owner(0), owner(2), calls);
