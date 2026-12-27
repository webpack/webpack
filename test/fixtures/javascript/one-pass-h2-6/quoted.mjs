export function probe(handler) {
	try {
		handler(function (a, b, c, d, e, f, g, h) {
			function bar() {
				return 1;
			}
			var foo = console.log,
				x = 2,
				c = 3;
			foo(
				bar() + (1 + "a") + "b",
				bar() + "a" + (2 + 3),
				x + 1 + (1 + 2) + "b",
				bar() + "a" + ("b" + c)
			);
		});
	} catch (error) {
		console.record(error.name, error.message);
	}
}
