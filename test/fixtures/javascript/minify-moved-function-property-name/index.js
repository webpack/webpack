var g = "global";
function load(module, require) {
	(function (g, factory) {
		module.exports = factory();
	})(0, function () {
		return require.g + "-" + typeof require;
	});
}
var first = {};
load(first, { g: "property" });
console.log(first.exports);
function labelled(module) {
	(function (g, factory) {
		module.exports = factory();
	})(0, function () {
		g: for (;;) break g;
		return "label";
	});
}
var second = {};
labelled(second);
console.log(second.exports);
function shadowing(module) {
	(function (g, factory) {
		module.exports = factory();
	})(0, function () {
		return g;
	});
}
var third = {};
shadowing(third);
console.log(third.exports);
