function early() {
	helper();
	var a;
	function helper() {
		console.log(a);
	}
	helper(a = 1);
}
function other(b) {
	var a;
	function helper() {
		console.log(a, b);
	}
	helper(b = 1);
}
early();
other(2);
