function scalar(a) {
	if (a) return 1;
	return 2;
}
var alias = scalar;
console.log(alias.name, scalar(0), alias(1));
function constructor(a) {
	this.value = a;
}
console.log(new constructor(4).value);
function overwritten(a) {
	a = 2;
	return a;
}
console.log(overwritten(0));
function classValue() {
	return class {};
}
console.log(typeof classValue());
