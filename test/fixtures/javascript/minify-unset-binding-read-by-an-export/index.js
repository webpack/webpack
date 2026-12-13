let slot;
const missing = undefined;
export function call() {
	slot?.run();
	return slot === void 0;
}
export function pass(log) {
	log(missing);
}
early();
let late;
export function early() {
	try {
		return late;
	} catch (error) {
		return error.name;
	}
}
console.log(call(), pass(console.log), early());
