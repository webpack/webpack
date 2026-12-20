export function sum() {
	let sum = 0;
	let pairs = fixtures.pairs;
	for (let [left, right] of pairs) sum += left + right;
	return sum;
}
export function shadowed() {
	let sum = 0;
	let pairs = fixtures.pairs;
	for (let [fixtures = 0, right] of pairs) sum += fixtures + right;
	return sum;
}
globalThis.fixtures = {
	get pairs() {
		console.log("read");
		return [[1, 2], [3, 4]];
	}
};
console.log(sum(), shadowed());
console.log(sum(), shadowed());
