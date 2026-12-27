export function probe(handler) {
	try {
		handler(function (a, b, c, d, e, f, g, h) {
			switch (ok) {
				case hello:
					break;
				default:
			}
		});
	} catch (error) {
		console.log(error.name, error.message);
	}
}
