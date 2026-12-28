var effects = [];
function sample() {
	value = 2;
	var value = value;
	return value;
}
function probe(handler) {
	try {
		effects.push("before");
		handler(sample());
	} catch (error) {
		console.log("caught", error.name, error.message, effects.join("|"));
	}
}
probe(function (value) {
	effects.push("value:" + value);
	throw new Error("authored-number:3");
});
