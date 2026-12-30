let stop = true;
function check() {
	console.log(stop);
	return stop;
}
function fail() {
	throw Error("loop");
}
try {
	(function () {
		if (check()) return 1;
		for (;;) fail();
	})();
	stop = false;
	(function () {
		if (check()) return 1;
		for (;;) fail();
	})();
} catch (error) {
	console.log(error.message);
}
