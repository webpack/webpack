console.value = 7;
var c = 0;
c += 1;
(0, eval)("c=5");
let b = c;
c = console.value;
console.log("global", b, c);
console.checkCopy = function (label, choose) {
	try { console.log(label, choose(0)); }
	catch (error) { console.log(label, error.name); }
};
console.invokeCopy = function (callback) { callback(); };
console.testCopy = function () { return false; };
console.checkCopy("captured", function () {
	let c = 0;
	c += 1;
	console.invokeCopy(function () { c = 5; });
	let b = c;
	let result = Math.abs(b);
	c = console.value;
	return result + "," + c;
});
console.checkCopy("arguments", function (c) {
	c = 0;
	c += 1;
	arguments[0] = 5;
	let b = c;
	return b;
});
console.checkCopy("eval", function () {
	let c = 0;
	c += 1;
	eval("c=5");
	let b = c;
	return b;
});
console.checkCopy("rollback", function () {
	let c = 0;
	c += 1;
	let b = c;
	let result = [Math.abs(b), Math.max(b, 4), String(b)];
	c = console.value;
	return result.join(",") + "," + c;
});
console.checkCopy("stopped", function () {
	let c = 0;
	c += 1;
	let b = c;
	c = console.value;
	console.log("stopped source", c);
	return [Math.abs(b), String(b)].join(",");
});
console.checkCopy("before", function () {
	let c = 0;
	c += 1;
	try { console.log(b); }
	catch (error) { console.log("before", error.name); }
	let b = c;
	return b;
});
console.checkCopy("written", function () {
	let c = 0;
	c += 1;
	let b = c;
	b = console.value;
	return b;
});
console.checkCopy("const write", function () {
	const c = 0;
	try { c += 1; }
	catch (error) { console.log("const write", error.name); }
	let b = c;
	return b;
});
console.checkCopy("heads", function () {
	let c = 0;
	c += 1;
	for (let b = c; console.testCopy();) { console.log(b); break; }
	for (var b = c; console.testCopy();) { console.log(b); break; }
	for (const d = c; console.testCopy();) { console.log(d); break; }
	return c;
});
console.checkCopy("delete", function () {
	let c = 0;
	c += 1;
	let b = c;
	return delete b;
});
console.checkCopy("contexts", function () {
	let c = 0;
	c += 1;
	let b = c;
	b: { console.log(JSON.stringify({ b })); break b; }
	return typeof b;
});
console.checkCopy("chain", function () {
	let c = 0;
	c += 1;
	let b = c;
	console.log("chain source", b);
	let d = b;
	console.log("chain copy", d, d);
	return b + d;
});
console.checkCopy("heritage", function () {
	let c = 0;
	c += 1;
	let b = c;
	return class extends b {};
});
delete console.checkCopy;
delete console.invokeCopy;
delete console.testCopy;
delete console.value;
