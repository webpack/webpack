var seen = [];
var c = 0;
function f() {
	var u = (function () {
		c = 1;
	})(void void function () {
		seen.push(1);
	}());
}
f();
console.log(seen, c);
