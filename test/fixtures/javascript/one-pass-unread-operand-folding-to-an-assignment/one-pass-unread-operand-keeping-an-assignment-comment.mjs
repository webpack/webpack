// ordinary retained owner token
var b = 0;
function f() {
	return false;
}
f() || ((b = 1) || 0);
f() || ((b = 2, b = 3) && 1);
console.log(b);
