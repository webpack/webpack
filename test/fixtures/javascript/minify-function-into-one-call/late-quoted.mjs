function probe(handler) {
	try {
		handler(function (a, b, c, d, e, f, g, h) {
			var log = [];
			(function () {
				function micro(value) { return value + "000"; }
				function formats(prefix) {
					var table = { f: micro, p: prefix };
					return table;
				}
				function locale(prefix) { log.push(formats(prefix).f(prefix.length)); }
				locale("x");
			})();
			return log.length + a + b + c + d + e + f + g + h;
		});
	} catch (error) {
		console.log("caught", error.name, error.message);
	}
}
probe(null);
