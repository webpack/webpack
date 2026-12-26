console.log("start");
function fixed() {
	const step = 1;
	return (n) => n + step;
}
function text() {
	let value = "a";
	return (s) => (value += s);
}
function receiver() {
	let value = 0;
	return (n) => [(value += n), this === undefined];
}
function twice() {
	let value = 0;
	return (n) => (value += n);
}
function passed() {
	let value = 0;
	return (n) => (value += n);
}
function once() {
	let value = 0;
	return (n) => (value += n);
}
class Counter {
	fixed = fixed();
	text = text();
	receiver = receiver();
	first = twice();
	second = twice();
	made = [passed].map((make) => make());
	add = once();
}
const counter = new Counter();
console.log(counter.fixed(1), counter.text("b"), counter.receiver(1));
console.log(counter.first(1), counter.second(2), counter.made[0](3));
console.log(counter.add(1), counter.add(1), new Counter().add(1));
function called() {
	let value = 5;
	return (n) => (value += n);
}
console.log(called()(1));
function tested() {
	let value = 6;
	return (n) => (value += n);
}
if (tested()(1)) console.log("tested");
export {};
