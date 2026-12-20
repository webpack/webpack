function outer() {
	function first() {
		function inner() {
			var count = 2;
			while (console.log(count) && --count > 0);
		}
		inner(0);
	}
	first();
	function second() {
		function inner() {
			var other = 2;
			while (console.log(other) && --other > 0);
		}
		inner(0);
	}
	second();
}
outer(0);
