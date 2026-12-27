export function probe(handler) {
	try {
		handler(function () {
			(console.value("left") <= console.value("right"), console.log("done"));
		});
	} catch (error) {
		console.log(error.name, error.message);
	}
}
