var calls = [];
var original = console.log;
function dot() {
	globalThis.console.log = function (value) {
		calls.push("dot:" + value);
	};
	return { value: 1 };
}
var first = dot();
console.log(first.value);
globalThis.console.log = original;
function computed() {
	globalThis["console"].log = function (value) {
		calls.push("computed:" + value);
	};
	return { value: 2 };
}
var second = computed();
console.log(second.value);
globalThis["console"].log = original;
console.log(calls.join());
