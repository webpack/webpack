function f(outer) {
	(function () {
		try {
			throw 0;
		} catch (oops) {
			var a = 1;
			console.log(oops, a);
		}
	})();
}
f();
