function* items(label) {
	console.log(label);
	yield 1;
}
function effect(label) {
	console.log(label);
	return label;
}
new (function (a) {})(1, ...items("function"));
new (class {})(effect("class"));
try {
	new (class {})(...null);
} catch (error) {
	console.log(error.name);
}
new (function (a = effect("default")) {})(undefined);
new (class {
	constructor() {
		effect("constructor");
	}
})(effect("argument"));
try {
	new (() => {})(effect("arrow"));
} catch (error) {
	console.log(error.name);
}
try {
	new (function* () {})(effect("generator"));
} catch (error) {
	console.log(error.name);
}
console.log(new (function () {})(effect("read")) instanceof Object);
