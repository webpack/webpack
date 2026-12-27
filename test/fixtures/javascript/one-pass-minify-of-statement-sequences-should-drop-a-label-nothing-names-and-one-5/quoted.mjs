export function probe(handler) {
	try {
		handler(function () {
			L: for (var i = 0; i < 3; i++)
				switch (i) {
					case 1:
						break L;
					default:
						console.log(i);
				}
		});
	} catch (error) {
		console.log(error.name, error.message);
	}
}
