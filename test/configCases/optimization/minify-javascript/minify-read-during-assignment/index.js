function during() {
	var t;
	t = (h(), 4);
	function h() {
		console.log(t);
	}
	console.log(t);
}
during();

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

it("should preserve reads during and after initialization", () => {
	expect(console.read()).toEqual([undefined, 4, 4, undefined, 0]);
});
