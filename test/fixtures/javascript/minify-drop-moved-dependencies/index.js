function make(value) {
	function read() {
		return value.value;
	}
	const result = read();
	return { value: result };
}
function logValue(value) {
	function first() {
		return second();
	}
	function second() {
		return first();
	}
	const effect = console.log("effect");
	return make(value);
}
globalThis.make = make;
globalThis.logValue = logValue;
console.log(logValue({ value: "live" }).value);
