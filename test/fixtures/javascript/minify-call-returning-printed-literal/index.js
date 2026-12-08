(function () {
	function packed() {
		var a = [0x5e, 0xad];
		var b = 0;
		b |= a[0];
		b <<= 8;
		b |= a[1];
		return b;
	}
	var inPlace = (function () {
		var c = 2;
		c *= 3;
		return c;
	})();
	var returnsFunction = (function () {
		function inner() {
			return 1;
		}
		return inner;
	})();
	console.log(packed().toString(16), inPlace, returnsFunction());
})();
