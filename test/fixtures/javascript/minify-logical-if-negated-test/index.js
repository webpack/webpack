var log = [];
function note(name) {
	log.push(name);
}
function both(a, b) {
	if (!a && !b) note("neither");
}
function either(a, b) {
	if (!a || !b) note("not both");
}
function sum(a, b) {
	if (!(a + b)) note("zero");
}
function nullish(a, b) {
	if (!(a ?? b)) note("nullish");
}
both(0, 0);
both(1, 0);
either(1, 1);
either(1, 0);
sum(1, -1);
sum(1, 1);
nullish(null, 0);
console.log(log.join());
