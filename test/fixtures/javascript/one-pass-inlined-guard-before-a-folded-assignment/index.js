var x = { y: 1 };
var z = 0;
function f(b) {
	if (z) return;
	b && (x.y = 2);
}
f(4);
console.log(x.y);
