// ordinary retained owner token
var b = 0;
function f() {
	return false;
}
f() || (3 && (b = 1) && 0);
console.log(b);
