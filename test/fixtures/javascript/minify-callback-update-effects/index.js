let value = 1;
function apply(read) {
	const delta = read();
	value += delta;
}
function seed() {
	value = 8;
	return ++value;
}
apply(seed);
console.log(value);
export { apply, seed };
