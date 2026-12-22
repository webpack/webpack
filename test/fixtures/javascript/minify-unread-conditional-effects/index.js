console.checkUnreadTrue = function (value) {
	var flag = 1;
	flag
		? (function () {
				console.log("kept-true", value);
				console.log("tail-true", value);
			})()
		: (function () {
				console.log("unreachable-true", value);
			})();
};
console.checkUnreadFalse = function (value) {
	var flag = 0;
	flag
		? (function () {
				console.log("unreachable-false", value);
			})()
		: (function () {
				console.log("kept-false", value);
				console.log("tail-false", value);
			})();
};
