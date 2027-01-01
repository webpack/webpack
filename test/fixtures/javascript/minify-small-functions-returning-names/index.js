function print() {
	var parts = [];
	try {
		for (var i = 0; i < arguments.length; i++) parts.push(arguments[i]);
	} catch (error) {}
	console.log(parts.join(0));
}
function log(...values) {
	print(...values);
}
function first(value) {
	return second(third(value), 0);
}
function third(value) {
	if ([value, log]) return value;
	return 0;
}
function second(one) {
	fourth(one);
}
function fourth(value) {
	log(value);
}
first(1);
