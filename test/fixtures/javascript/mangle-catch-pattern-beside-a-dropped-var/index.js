// A catch pattern's name a dropped `var` redeclares is counted in the function,
// apart from the names the pattern and the catch body already took.
const log = [];
const note = (...values) => {
	log.push(values.join("+"));
};
export function second(run) {
	var message;
	try {
		run();
	} catch ({ name, message = "none" }) {
		note(name, message);
	}
}
export function last(run) {
	var third;
	try {
		run();
	} catch ({ first, second, third }) {
		note(first, second, third);
	}
}
export function body(run) {
	var second;
	try {
		run();
	} catch ({ first, second }) {
		const read = () => first;
		let held = read();
		note(held, read(), first, second);
	}
}
second(() => {
	throw { name: 1 };
});
second(() => {
	throw { name: 1, message: 2 };
});
last(() => {
	throw { first: 3, second: 4, third: 5 };
});
body(() => {
	throw { first: 6, second: 7 };
});
console.log(log.join());
