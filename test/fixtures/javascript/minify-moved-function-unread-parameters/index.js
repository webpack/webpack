var out = {};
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
})(out);
console.log(out.settle([0]), out.counts([0]));
