var c = 5;
var d = 5;
var x = 1;
function g(v) {
	return v;
}
g(1) || (!((c = 0), 3) || 0);
g(1) || (x === ((d = 0), 2) && 0);
console.log(c, d);
g(0) || (!((c = 1), 3) && 0);
g(0) || (x === ((d = 1), 2) && 0);
console.log(c, d);
