var log = [];
function run(value) {
	console.log(value);
	return value;
}
function returned(x) {
	return (x = (run(1), 2)), x;
}
function chosen(x) {
	if (x.a) return (x = (run(3), x.b)), x;
	return 0;
}
console.log(returned(), 3, chosen({ a: 1, b: 4 }), log.length);
