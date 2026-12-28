async function asynchronous(value) {
	var fallback = 3;
	value ||= fallback;
	return value;
}
function* generator(value) {
	var fallback = 3;
	value ||= fallback;
	yield value;
}
asynchronous(0).then(value => console.log("async", value));
console.log("generator", generator(0).next().value);
