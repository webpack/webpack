export function probe(handler) {
	try {
		handler(function (value) {
			const identity = (item) => item;
			return identity(function (unused) {
				return arguments[0];
			})(value);
		});
	} catch (error) {
		console.log(error.message);
	}
}
