(function (exports) {
	function settle(value, unused) {
		var copy = value.slice();
		try {
			copy.push(1);
		} catch (error) {}
		return copy;
	}
	function counts(value, unused) {
		try {
			value.push(arguments.length);
		} catch (error) {}
		return value;
	}
	exports.settle = function (value) {
		return settle(value);
	};
	exports.counts = function (value) {
		return counts(value);
	};
})(exports);
console.log(exports.settle([0]), exports.counts([0]));
