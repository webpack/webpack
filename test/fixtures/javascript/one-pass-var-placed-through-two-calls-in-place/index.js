var b = 10;
function outer() {
	function middle() {
		function inner() {
			var count = 2;
			while (console.log(count) && --count > 0);
		}
		inner(0);
	}
	middle();
	function late() {
		return --b;
	}
	var b = late();
	console.log(b);
}
outer(0);
