(function () {
	Number.prototype.label = "number";
	function packed() {
		var b = 0;
		b |= 5;
		return b;
	}
	function constant() {
		var value = 7;
		return value;
	}
	console.log(packed().label, constant().label);
})();
