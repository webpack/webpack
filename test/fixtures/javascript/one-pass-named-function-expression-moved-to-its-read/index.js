function module(exports) {
	var countBits = function countBits(x) {
		return x.toString(2).length;
	};
	var countBytes = function countBytes(x) {
		return Math.ceil(countBits(x) / 8);
	};
	var recursive = function recursive(x) {
		return x > 0 ? recursive(x - 1) + 1 : 0;
	};
	var self = function self() {
		return self;
	};
	exports.bytes = function (value) {
		return countBytes(value);
	};
	exports.depth = function (value) {
		return recursive(value);
	};
	exports.same = function () {
		return self() === self;
	};
}
var exported = {};
module(exported);
console.log(exported.bytes(300), exported.depth(3), exported.same());
