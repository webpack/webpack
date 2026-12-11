var values = [1, 1, 1];
globalThis.reset = function () {
	var local = values;
	local[0] = local[1] = local[2] = 0;
	return local;
};
console.log(globalThis.reset() === values, values.join(","));
var current = [1];
globalThis.keep = function () {
	var local = current;
	current = [2];
	return local[0];
};
console.log(globalThis.keep(), current[0]);
var sharedOnly = [0];
globalThis.take = function () {
	var alias = sharedOnly;
	alias[0]++;
	return alias;
};
console.log(globalThis.take() === globalThis.take());
console.log(early());
var later = [3];
function early() {
	var alias = later;
	console.log("early");
	return alias;
}
console.log(early());
globalThis.makeReader = (value) => () => {
	var alias = value;
	console.log(alias, alias);
	return alias;
};
console.log(globalThis.makeReader(4)());
