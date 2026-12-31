// A function or body moved into another keeps clear of every name read
// there, and a `var` it leaves of each name a block between declares.
const outer = (value, next) => {
	const build = () => value;
	const prepare = (inner) => [inner, inner, build()];
	return prepare(next());
};
console.log(outer(1, () => 2).join(), outer(3, () => 4).join());
function apply(value, offset, callback) {
	return callback(value) + offset;
}
globalThis.run = (value, transform) =>
	apply(value, globalThis.offset, (value) => transform(value));
globalThis.offset = 1;
console.log(globalThis.run(2, (value) => value * 2));
const caught = (read) => {
	var first = read();
	{
		let second = read();
		console.log({ x: second }.x);
		try {
			throw 1;
		} catch (error) {
			var error = read();
			console.log(error, second);
		}
	}
	return first;
};
let turn = 0;
console.log(caught(() => ++turn));
const branch = (seed, make, keep) => {
	if (seed) {
		let first = make(seed);
		(function () {
			var second = make(first);
			keep(second, second);
		})();
		keep(first, first);
	}
};
branch(1, (value) => value + 1, console.log);
// The helper keeps its names alike with its last argument folded in or not.
const limit = (list, count) => {
	const kept = [];
	for (const item of list) {
		if (kept.length === count) break;
		kept.push(item);
	}
	return kept;
};
const pair = (list) => {
	const kept = [];
	for (const item of list) {
		if (kept.length === 2) break;
		kept.push(item);
	}
	return kept;
};
console.log(limit([1, 2, 3], 1).join(), pair([1, 2, 3]).join());
const back = (list, stop) => {
	let missing;
	const seen = [];
	for (const item of list) {
		if (item === stop) return missing;
		seen.push(item);
	}
	return seen;
};
console.log(back([1, 2], 2), back([1], 2).join());
