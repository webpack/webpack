export function probe(handler) {
	try {
		handler(function (value) {
			({}).discard = value;
		});
	} catch (error) {
		console.log(error.message);
	}
}
