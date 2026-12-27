export function probe(handler) {
	try {
		handler(function (events) {
			for (let index = 0; index < 4; index++) {
				if (index & 1) {
					events.push(index);
					continue;
				}
				let unused = events.push(-index);
			}
		});
	} catch (error) {
		console.log(error.name, error.message);
	}
}
