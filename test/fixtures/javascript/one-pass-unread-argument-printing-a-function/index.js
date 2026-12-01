var seen = [];
function f() {
	var u = function () {}(void void function () { seen.push(1); }());
}
f();
console.log(seen);
