// A name another function sets passes for a parameter read before the body
// runs anything, and nowhere else.
const make = () => {
	let count = 1;
	const bump = () => {
		count++;
		return 7;
	};
	const log = [];
	const list = (first, second) => log.push([first, second].join("/"));
	const first = (value, key) => !!list(value, key);
	const later = (value, key) => list(key(), value);
	const nested = (value) => ((inner) => [bump(), inner])(value);
	return (key) => {
		if (key) {
			first(count, key);
			later(count, bump);
			log.push(nested(count));
		}
		return log.join();
	};
};
console.log(make()(1), make()(0), make()(2));
const order = () => {
	const seen = [];
	const show = (one, other) => {
		seen.push(one, other);
		return one;
	};
	let low = 1;
	let high = 2;
	const grow = () => {
		low++;
		high++;
		return 7;
	};
	const run = (key) => {
		if (key) {
			low = key + 1;
			high = low + 1;
			return (function (one, other) {
				return show(other, one);
			})(low, high);
		}
		grow();
		return 3;
	};
	run(1);
	run(0);
	run(2);
	return seen.join();
};
console.log(order());
// The global a parameter is passed may change as the body runs.
var key;
for (key in { a: 1, b: 2 }) {
	(function (captured) {
		console.log(captured, (globalThis.key = "changed"), captured);
	})(key);
}
