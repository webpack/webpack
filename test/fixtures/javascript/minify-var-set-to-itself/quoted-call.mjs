function sample() {
	value = 2;
	var value = value;
	return value;
}
function probe(handler) {
	try {
		handler(sample());
	} catch (error) {
		console.log("caught", error.name, error.message);
	}
}
probe(null);
