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
console.log(owner.call(null, 0), owner.call(null, 2), calls);
