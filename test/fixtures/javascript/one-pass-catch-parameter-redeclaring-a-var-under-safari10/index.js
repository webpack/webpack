function caught() {
	var error = 5;
	try {
		throw "thrown";
	} catch (error) {
		console.log(error);
	}
	return error;
}
console.log(caught());
