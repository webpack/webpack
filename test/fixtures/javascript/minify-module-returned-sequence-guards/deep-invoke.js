for (const value of [2, 1n]) {
	try {
		console.log("result", f(value));
	} catch (error) {
		console.log(error.name, error.message);
	}
}
