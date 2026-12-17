function narrow() {
	if (a) if (b) var left = 1; else var right = 2;
	return left + right;
}
function chained() {
	if (a) if (b) if (c) var left = 1; else var right = 2;
	return left + right;
}
function negated() {
	if (!a) {} else if (b) var left = 1; else var right = 2;
	return left + right;
}
function relation() {
	if (object < 1) if (b) var left = 1; else var right = 2;
	return left + right;
}
function keepString() {
	if (a) if (b) var left = "text"; else var right = 2;
	return left + right;
}
function keepParameter(left) {
	if (a) if (b) var left = 1; else var right = 2;
	return left + right;
}
function keepBoth() {
	if (a) { var left = 1; var right = 2; }
	return left + right;
}
function keepEval() {
	if (eval("left = 3; true")) if (b) var left = 1; else var right = 2;
	return left + right;
}
function keepWrite() {
	if ((left = 3, a)) if (b) var left = 1; else var right = 2;
	return left + right;
}

const state = { a: false, b: false, c: false };
Object.defineProperties(globalThis, {
	a: { configurable: true, get() { console.log("a"); return state.a; } },
	b: { configurable: true, get() { console.log("b"); return state.b; } },
	c: { configurable: true, get() { console.log("c"); return state.c; } }
});
for (const first of [false, true]) for (const second of [false, true]) {
	for (const third of [false, true]) {
		state.a = first; state.b = second; state.c = third;
		console.log(narrow(), chained(), negated());
	}
}
state.a = true;
for (const second of [false, true]) {
	state.b = second;
	console.log(keepString(), keepParameter(7), keepBoth(), keepEval(), keepWrite());
}
var object = {
	valueOf() { console.log("convert"); return 0; }
};
console.log(relation());
object = Symbol("relation");
try { relation(); } catch (error) { console.log(error.name); }
