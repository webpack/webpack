// A write just before the first read of its name prints there, and one
// folding into a read another write took keeps both.
const run = (props, show) => {
	let name;
	name = props.name;
	name = (props.pick || String)(name.default, name.update);
	show(name);
	let count = 1;
	count = count + 1;
	show(count);
	count = 2;
	count = 3;
	show(count);
	count = props.zero;
	count = count || 4;
	show(count);
	return count;
};
console.log(run({ name: { default: "a", update: "b" }, pick: (a, b) => a + b, zero: 0 }, console.log));
const states = (fresh) => {
	let first = 1;
	let second = 2;
	let third = 3;
	const reset = () => {
		first = null;
		second = null;
		third = null;
	};
	const pair = () => {
		first = 0;
		second = 0;
	};
	if (fresh) reset();
	else pair();
	return [first, second, third];
};
console.log(states(true).join(), states(false).join());
const early = () => {
	var Early = ((Early = 1), (Early = 2), Early || {});
	return Early;
};
console.log(early());
const receiver = () => {
	const held = {
		self() {
			return this === held;
		}
	};
	let read;
	read = held.self;
	const bare = read();
	read = held;
	return [bare, read.self()].join();
};
console.log(receiver());
