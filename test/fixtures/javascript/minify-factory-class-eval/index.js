const make = () => {
	let value = 0;
	return (n) => (value += n);
};
class Counter {
	add = make();
}
console.log(new Counter().add(1), eval("typeof make"));
export {};
