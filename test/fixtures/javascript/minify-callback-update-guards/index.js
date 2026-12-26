let one = 1;
function applyOne(read) {
	const delta = read();
	one += delta;
}
function seedOne() {
	return ((one = 2), 1);
}
applyOne(seedOne);
let two = 1;
function applyTwo(read) {
	const [delta] = read();
	two += delta;
}
function seedTwo() {
	two = 2;
	return [1];
}
applyTwo(seedTwo);
let three = 1;
function applyThree(read) {
	const delta = read();
	one += delta;
}
function seedThree() {
	three = 2;
	return 1;
}
applyThree(seedThree);
let four = 1;
function applyFour(read) {
	const delta = read();
	four -= delta;
}
function seedFour() {
	four = 2;
	return 5;
}
applyFour(seedFour);
let five = 1;
function applyFive(read) {
	const delta = read();
	five += delta;
}
function seedFive() {
	five = 2;
	return 1;
}
applyFive(seedFive);
applyFive(seedFive);
let six = 1;
function applySix(read) {
	const delta = read();
	six = delta - six;
}
function seedSix() {
	six = 2;
	return 5;
}
applySix(seedSix);
let seven = 1;
function applySeven(read) {
	const delta = read();
	seven += delta;
}
function seedSeven() {
	seven = 2;
	return "1";
}
applySeven(seedSeven);
console.log(one, two, three, four, five, six, seven);
