export function probe(handler) {
	try {
		handler(function (a, b, c, d, e, f, g, h) {
			(ok, hello);
		});
	} catch (error) {
		console.log(error.name, error.message);
	}
}
