var log = [];
var o = {
	valueOf() {
		log.push("o");
		return "o";
	}
};
var b = {
	toString() {
		log.push("b");
		return "b";
	}
};
function unknown(a, b) {
	return a + ("in " + b);
}
function observed(b) {
	return o + ("in " + b);
}
function numeric(a, b) {
	return typeof a + (1 + b);
}
function number(b) {
	return 1e20 + ("in " + b);
}
function folded(a, c) {
	return typeof a + ("in " + "b" + c);
}
console.log(unknown(o, b), observed(b), numeric(1, 2), number(b), folded(1, 2));
console.log(log.join());
