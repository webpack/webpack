export function probe(handler) {
	try {
		handler(function () {
			const discarded = {
				[console.value("left") <= console.value("right")]: 0
			};
			console.log("done");
		});
	} catch (error) {
		console.log(error.name, error.message);
	}
}
