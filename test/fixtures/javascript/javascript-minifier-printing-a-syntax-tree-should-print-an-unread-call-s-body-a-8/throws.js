function number(a) {
	return +a;
}
function relation(a, b) {
	return a in b;
}
function instance(a, b) {
	return a instanceof b;
}
console.log(number("4"), number("bad"));
try {
	number(1n);
} catch (e) {
	console.log(e.name, e.message);
}
try {
	number(Symbol("x"));
} catch (e) {
	console.log(e.name, e.message);
}
try {
	relation("x", null);
} catch (e) {
	console.log(e.name);
}
try {
	instance(1, 2);
} catch (e) {
	console.log(e.name);
}
function authored(a) {
	if (a) throw new Error("fixed scalar message");
	return 0;
}
try {
	authored(1);
} catch (e) {
	console.log(e.name, e.message);
}
