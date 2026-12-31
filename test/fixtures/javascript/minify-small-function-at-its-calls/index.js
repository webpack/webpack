// A function holding one small expression prints that at each call, where
// that is shorter and runs everything in the order the calls did.
const log = [];
(function () {
	const priorities = {};
	function setPriority(unit, priority) {
		priorities[unit] = priority;
	}
	setPriority("hour", 13);
	setPriority("minute", 14);
	setPriority("second", 15);
	log.push(JSON.stringify(priorities));
})();
(function () {
	const table = { a: 1, b: 2 };
	function read(key) {
		return table[key];
	}
	function next(key) {
		return read(key) + 1;
	}
	function outer(key) {
		return next(key);
	}
	log.push(outer("a"), next("b"), outer("b"), read("a"), next("a"));
})();
(function () {
	function add(value) {
		return value + 1;
	}
	function double(value) {
		return value * 2;
	}
	log.push(add(add(1)), add(double(add(2))), double(double(add(3))), double(add(double(4))));
})();
// What runs keeps its order: `subtract` reads its second parameter first.
(function () {
	let count = 0;
	function subtract(a, b) {
		return b - a;
	}
	function both(a, b) {
		return a && b;
	}
	log.push(subtract(count++, (count += 5)), subtract(1, count++), both(0, count++), both(count++, 4), count);
})();
// Reading its own name, as one calling itself does, it stays.
(function () {
	let depth = 0;
	function left(value) {
		return depth > 5 ? value : right(value);
	}
	function right(value) {
		return depth++, left(value);
	}
	const down = function down(value) {
		return value > 0 ? down(value - 1) + 1 : 0;
	};
	log.push(left(1), right(2), left(3), down(3), down(2));
})();
// A `const` read before it is set throws still.
(function () {
	function early() {
		return size * 2;
	}
	try {
		early();
	} catch (error) {
		log.push(error.name);
	}
	const size = 3;
	log.push(early(), early());
})();
// A member returned is no receiver of the call after it.
(function () {
	const held = {
		self() {
			return this === held;
		}
	};
	function get() {
		return held.self;
	}
	function run(callback) {
		return callback(1);
	}
	log.push(get()(), get() === held.self, run(held.self));
})();
// An object read through one keeps every read of it.
(function () {
	const store = { a: 1, b: { c: 2 } };
	function make() {
		return store;
	}
	log.push(make().a, JSON.stringify(store.b), make().b.c + 1);
})();
(function () {
	const shared = { list: [] };
	function add(value) {
		shared.list.push(value);
	}
	add(1);
	add(2);
	log.push(shared.list.join("+"));
})();
// The constants a copy holds fold with what stands beside them.
(function () {
	const label = "text";
	function wrap(text) {
		return "[" + text + "]";
	}
	function sum(a, b) {
		return a * 2 + b;
	}
	log.push(wrap(label) + log.length, wrap("other"), sum(3, 1) + log.length, sum(4, 1));
})();
console.log(log.join());
