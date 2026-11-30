function first() {
	var t;
	t = (h(), 4);
	function h() {
		console.log(t);
	}
	console.log(t);
}
first();
function after() {
	var t;
	t = 4;
	function h() {
		console.log(t);
	}
	h();
}
after();
function nested() {
	var t;
	t = (h(), 0);
	function h() {
		function g() {
			console.log(t);
		}
		g();
	}
	console.log(t);
}
nested();
