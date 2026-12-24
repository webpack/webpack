const make = () => {
	let value = 0;
	return (delta) => (value += delta);
};
function create() {
	let value = 1;
	return (delta) => (value += delta);
}
class Counter {
	add = make();
	static next = create();
}
const a = new Counter();
console.log(a.add(1), new Counter().add(1), a.add(1), Counter.next(2));
export {};
