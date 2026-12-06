(function (b) {
	(() => {
		b = 2;
	})();
	console.log(arguments.length, b);
})(1);
