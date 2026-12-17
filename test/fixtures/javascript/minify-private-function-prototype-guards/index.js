(function () {
	function Shared() {}
	var alias = Shared;
	Shared.prototype.disposable = 7;
	console.log(alias.prototype.disposable);
})();
(function () {
	function Replaced() {}
	var value = { prototype: {} };
	Replaced = value;
	Replaced.prototype.disposable = 8;
	console.log(value.prototype.disposable);
})();
(function () {
	function Parameter() {
		console.log("argument");
	}
	(function (Parameter) {
		function Parameter() {}
		Parameter.prototype.disposable = 9;
		console.log(arguments[0].prototype.disposable);
	})(Parameter);
})();
try {
	(function () {
		function Duplicate() {}
		async function Duplicate() {}
		Duplicate.prototype.disposable = 10;
	})();
} catch (error) {
	console.log(error.name);
}
(function () {
	function* Generator() {}
	Generator.prototype.disposable = 11;
	console.log(Generator.prototype.disposable);
})();
(function () {
	function Pinned() {}
	Pinned.prototype.disposable = 12;
	console.log(eval("Pinned.prototype.disposable"));
})();
Object.defineProperty(Object.prototype, "observed", {
	configurable: true,
	set(value) {
		console.log("set", value);
	}
});
(function () {
	function WithSetter() {}
	WithSetter.prototype.observed = 13;
})();
delete Object.prototype.observed;
