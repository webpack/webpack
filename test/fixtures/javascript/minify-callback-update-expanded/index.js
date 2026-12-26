let value = 1;
function apply(read) {
	const delta = read();
	value = value - delta;
}
function seed() {
	value = 8;
	return 1;
}
apply(seed);
console.log(value);
