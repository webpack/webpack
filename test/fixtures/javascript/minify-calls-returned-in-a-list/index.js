// A function called twice in one list returns a list of its own each time.
(function () {
	function Named() {
		return 1;
	}
	function makes() {
		return [Named].concat(say(1));
	}
	var pair = [makes(), makes()];
	say(pair.length, given(1));
})();
(function () {
	function Named() {
		return 1;
	}
	function makes() {
		return [Named].concat(1);
	}
	var pair = [makes(), makes()];
	say(pair.length, given(1));
})();
(function () {
	function Named() {
		return 1;
	}
	function makes() {
		return [Named].concat(1);
	}
	var pair = [makes(), makes()];
	say(pair === 1, given(say)());
})();
(function () {
	function Named() {
		return 1;
	}
	function makes() {
		return [Named].concat(1);
	}
	var pair = [0, makes()];
	say(pair, pair);
})();
(function () {
	function Named() {
		return 1;
	}
	function makes() {
		return [Named].concat(1);
	}
	var pair = [makes(), makes()];
	// Each its own.
	say(pair[0][0] === pair[1][0], pair[given(0)][0]());
})();
(function (zero, one = 1) {
	say([zero, say(2), zero, one, zero, one].map(String).join(","));
})(1, 2);
