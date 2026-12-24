let value = 1;
function apply(seed) {
	var delta = seed();
	value += delta;
}
function seed() {
	value = 2;
	return 1;
}
apply(seed);
console.log(value);
