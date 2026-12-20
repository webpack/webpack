function run(start) {
	var target, n = start;
	function check() {
		return n++ > 0;
	}
	function argument() {
		return 0;
	}
	(function (unused) {
		if (check()) return;
		var dead = (target = 1);
		unused;
	})(argument());
	return target;
}
console.log(run(0), run(1));

function captured(flag) {
	var read;
	(function () {
		read = function () { return value; };
		if (flag) return;
		var value = {};
	})();
	return typeof read();
}
console.log(captured(false), captured(true));
