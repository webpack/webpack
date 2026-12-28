function pure(value) {
	var fallback = 3;
	value ||= fallback;
	return value;
}
console.log(pure(0), pure(1));
var bad = globalThis.bad;
try {
	bad();
	bad();
} catch (error) {
	console.log("caught", error.name, error.message);
}
