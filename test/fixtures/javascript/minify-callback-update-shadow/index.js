let value = 1;
function apply(read) {
	const delta = read();
	value += delta;
}
function seed() {
	let value = 8;
	return 1;
}
apply(seed);
console.log(value);
export { apply, seed };
