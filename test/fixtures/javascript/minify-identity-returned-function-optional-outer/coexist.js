const scalarIdentity = (value) => value;
console.log(scalarIdentity((value) => value + 1)?.(1));
function complete(flag) {
	return flag ? void 5 : void 0;
}
console.log(complete(0), complete(1));
(function () {
	var k = "a";
	console.log(f());
	function f() {
		var v = { a: 1 }[k];
		g(v);
		return v + v;
	}
	function g() {}
})();
