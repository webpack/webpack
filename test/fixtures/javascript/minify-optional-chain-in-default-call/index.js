function use(input, value = (() => {
	var current;
	return (current = input.current) === null || current === void 0
		? void 0
		: current.read();
})()) {
	console.log(value);
}

function make(current) {
	return {
		get current() {
			console.log("current");
			return current;
		}
	};
}

use(make(null));
use(make(undefined));
const receiver = {
	read() {
		console.log(this === receiver);
		return 3;
	}
};
use(make(receiver));
use(make(null), 4);

function keep(input) {
	let saved;
	return (() => {
		var current;
		return (current = input.current) === null || current === void 0
			? void 0
			: current.read(saved = current);
	})();
}
console.log(keep(make({ read(value) { return this === value; } })));
