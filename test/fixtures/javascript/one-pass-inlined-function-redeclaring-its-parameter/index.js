var a = 100;
function outer() {
	function middle() {
		function inner(a) {
			function none() {}
			var a = none();
			function take() {}
			var arguments = take((0, 0 << (-1 << 0[1])), /x/);
		}
		var u = inner();
	}
	var v = middle();
}
var w = outer(0);
console.log(a);
