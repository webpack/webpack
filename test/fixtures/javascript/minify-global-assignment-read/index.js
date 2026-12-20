let reads = 0;
Object.defineProperty(globalThis, "value", {
	get() {
		return ++reads;
	},
	set(next) {
		console.log(next);
	}
});
function read(next) {
	value = next;
	if (value) return value;
	return 0;
}
function fail(next) {
	value = next;
	if (value) throw value;
	throw 0;
}
console.log(read(1));
try {
	fail(1);
} catch (error) {
	console.log(error);
}
