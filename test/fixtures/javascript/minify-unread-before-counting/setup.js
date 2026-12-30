String.prototype.first = "from a string";
function log(...values) {
	console.log(JSON.stringify(values));
}
function value(given) {
	return given;
}
function receiver() {
	return Object.keys(this);
}
function attempt(read) {
	try {
		return read();
	} catch (error) {
		return error.name;
	}
}
