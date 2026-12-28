function probe(handler) {
	try {
		handler(function (a, b, c, d, e, f, g, h) {
			var fallback = 3;
			a ||= fallback;
			return a;
		});
	} catch (error) {
		console.log("caught", error.name, error.message);
	}
	try {
		handler(class Held {
			method(value) {
				var fallback = 3;
				value ||= fallback;
				return value;
			}
		});
	} catch (error) {
		console.log("class", error.name, error.message);
	}
}
probe(null);
