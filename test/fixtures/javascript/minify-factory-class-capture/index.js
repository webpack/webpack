let seed = 2;
const make = () => {
	let value = 0;
	return (delta) => (value += delta + seed);
};
class Counter {
	static next = make();
}
console.log(Counter.next(1));
export {};
