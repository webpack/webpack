export function probe(handler) {
	try {
		handler(function (a, b, c, d, e, f, g, h) {
			var foo = console.log;
			foo("11ab", "1a5", "6b", "1ab3");
		});
	} catch (error) {
		console.record(error.name, error.message);
	}
}
