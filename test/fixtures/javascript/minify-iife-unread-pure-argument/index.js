function load(module, require) {
	(function (global, factory) {
		module.exports = factory();
	})(this, function () {
		var base = require.base;
		for (var i = 0; i < 2; i++) console.log(base + i);
		return base;
	});
}
var first = {};
load(first, { base: 1 });
console.log(first.exports);
function effect(module, read) {
	(function (global, factory) {
		module.exports = factory();
	})(read(), function () {
		var base = 2;
		for (var i = 0; i < 2; i++) console.log(base + i);
		return base;
	});
}
var second = {};
effect(second, function () {
	console.log("read");
});
console.log(second.exports);
