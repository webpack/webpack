let number = 0;
let string = "";
console.log((number += 1, number += 2), (string += 1, string += 2));
let overwritten = 1;
console.log(overwritten += (overwritten = 4), overwritten);
let skipped = 1;
globalThis.receiver?.log(skipped += 2);
console.log(skipped);
let long = "abcdefghijklmnopqrstuvwxyz0123456789";
console.log((long += 1, long += 2), (long += 3, long += 4), (long += 5, long += 6), (long += 7, long += 8));
let captured = 0;
function unusedWriter() {
	captured = "changed";
}
function unusedReader() {
	console.log(captured);
}
console.log((captured += 1, captured += 2));
let shared = 0;
function unusedSibling() {
	shared = 9;
}
globalThis.readShared = () => shared;
console.log(shared += 1, globalThis.readShared(), shared += 2);
let calls = 0;
function bump() {
	calls++;
	return 0;
}
console.log(bump() ? 1 : 2);
console.log(calls);
