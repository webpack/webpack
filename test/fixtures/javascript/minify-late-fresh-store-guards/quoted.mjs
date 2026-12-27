export function probe(handler) {
	try {
		handler(function (value) {
			(0, {}).discard = value;
		});
	} catch (error) {
		console.log(error.message);
	}
}
