function scalar(value) {
	var fallback = 3;
	value ||= fallback;
	return value;
}
try {
	console.log(scalar(0) * 1n);
} catch (error) {
	console.log("product", error.name, error.message);
}
try {
	new (scalar(0))();
} catch (error) {
	console.log("new", error.name, error.message);
}
try {
	scalar(0)`tag`;
} catch (error) {
	console.log("tag", error.name, error.message);
}
console.log(delete scalar(0).value);
