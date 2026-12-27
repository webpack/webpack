export function probe(handler) {
	try {
		handler(function (a, b, c, d, e, f, g, h) {
			switch (ok) {
				case hello:
					let value = 20;
					value;
					break;
				default:
					let spare = 30;
					spare;
			}
		});
	} catch (error) {
		console.log(error.name, error.message);
	}
}
