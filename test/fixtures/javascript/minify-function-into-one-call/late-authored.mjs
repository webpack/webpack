function fail(value) {
	var error = new Error("written:" + value);
	Object.defineProperty(error, "message", {
		get() {
			console.log("message-read");
			return "fixed-custom:" + value;
		}
	});
	throw error;
}
try {
	(function () {
		function micro(value) { return value + "000"; }
		function formats(prefix) {
			var table = { f: micro, p: prefix };
			return table;
		}
		function locale(prefix) { fail(formats(prefix).f(prefix.length)); }
		locale("x");
	})();
} catch (error) {
	console.log("caught", error.constructor === Error, error.name, error.message);
}
