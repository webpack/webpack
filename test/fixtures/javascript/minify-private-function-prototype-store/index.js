var result = (function () {
	function Unused() {
		// constructor details
	}
	Unused.prototype.disposable = function () {};
})();
console.log(result);

(function () {
	var captured = { value: 1 };
	function UnusedWithEffect() {
		return captured;
	}
	UnusedWithEffect.prototype.disposable = console.log("rhs");
})();
