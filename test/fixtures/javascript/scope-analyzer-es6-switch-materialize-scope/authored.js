try {
	switch (ok) {
		case hello:
			let value = 20;
			value;
			break;
		default:
			let spare = 30;
			spare;
	}
} catch (error) {
	console.log(error.constructor === Error, error.name, error.message);
}
