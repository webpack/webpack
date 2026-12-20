var a = 100;
var b = 10;
function g(v) {
	return [v, b];
}
console.log(g((~a ? --b : 0) ? false : 0), g((~a ? --b : 0) ? false : 1));
