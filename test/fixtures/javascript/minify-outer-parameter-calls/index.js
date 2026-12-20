(function () {
	// A parameter passed a constant by the one call folds the calls reading it.
	var zoom = function (range) {
		var isUnder = function (accuracy) {
			return range <= accuracy;
		};
		if (isUnder(0)) return 15;
		if (isUnder(50)) return 14;
		if (isUnder(100)) return 13;
		return 11;
	};
	// Called twice with different values, it stays.
	var twice = function (range) {
		var isUnder = function (accuracy) {
			return range <= accuracy;
		};
		return isUnder(0) ? 1 : isUnder(50) ? 2 : 3;
	};
	console.log(zoom(75), twice(75), twice(-1));
})();
