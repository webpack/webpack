const log = [];
const note = (value) => (log.push(value), value);
function beside(x) {
	var a;
	var b = ((a = {}), (a.c = x), a);
	return [a, b, a === b];
}
function chain(x) {
	let a;
	let b;
	let c = ((a = [note(1)]), (b = [note(2)]), a.push(b), b.push(x), a);
	return [a, b, c].join("|");
}
function itself(x) {
	var a;
	var b = ((a = [a, x]), a.push(x), a);
	return [a, b].join("|");
}
function added(x) {
	var a;
	var b = ((a += x), note(a), a);
	return [a, b].join("|");
}
function both(x) {
	var a;
	var b;
	var c = ((a = b = x), note(a), b);
	return [a, b, c].join("|");
}
function past(x) {
	var a;
	var b = note(x);
	var c = ((a = [x]), a.push(b), a);
	return [a, b, c].join("|");
}
function named() {
	var a;
	var b = ((a = function () {}), (a.c = 1), a);
	return typeof a + b.c;
}
console.log(JSON.stringify(beside(3)), chain(4), itself(5), added(6), both(6), past(7), named(), log.join());
