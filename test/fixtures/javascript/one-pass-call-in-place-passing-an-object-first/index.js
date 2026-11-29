var log = console.log;
var outer = (function (unused) {
	{
		var inner = (function () {
			log("first");
			return log("second");
		})(({}));
	}
})();
