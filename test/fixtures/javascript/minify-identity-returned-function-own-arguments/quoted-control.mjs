export function probe(handler) {
	try {
		handler(function (value) {
			return (function (unused) {
				return arguments[0];
			})(value);
		});
	} catch (error) {
		console.log(error.message);
	}
}
