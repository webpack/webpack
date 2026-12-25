// The `var` of a function standing in its call's place lands in the function
// around it, so no `let`, `const`, class or catch name between shares its name.
const log = [];
const make = (value) => {
	log.push(value);
	return value + 1;
};
const keep = (...values) => {
	log.push(values.join("+"));
};
export function branch(seed) {
	if (seed) {
		let first = make(seed);
		(function () {
			var second = make(first);
			keep(second, second);
		})();
		keep(first, first);
	}
}
export function declared(seed) {
	{
		const first = make(seed);
		function run() {
			var second = make(seed);
			if (second) keep(second, second);
		}
		run();
		keep(first);
	}
}
export function caught(seed) {
	try {
		let first = make(seed);
		(() => {
			var second = make(first);
			keep(second, second);
		})();
		keep(first);
		throw { message: first };
	} catch ({ message }) {
		(() => {
			var third = make(message);
			keep(third, third);
		})();
		keep(message);
	}
}
export function nested(seed) {
	{
		class Outer {}
		let first = make(seed);
		{
			const inner = make(first);
			(() => {
				for (var key in { a: 1 }) keep(key, key);
				var second = make(inner);
				keep(second, second);
			})();
			keep(inner, first, typeof Outer);
		}
	}
}
for (const run of [branch, declared, caught, nested]) run(1);
console.log(log.join());
