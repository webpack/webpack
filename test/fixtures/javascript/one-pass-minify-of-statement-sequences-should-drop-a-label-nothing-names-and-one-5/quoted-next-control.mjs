export function probe(handler) {
	try {
		handler(function () {
			for (var i = 0; i < 3 && i !== 1; i++) console.log(i);
		});
	} catch (error) {
		console.log(error.name, error.message);
	}
}
