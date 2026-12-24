(function () {
	function arguments() {}
	console.log(typeof arguments);
})();
function outer() {
	(function () {
		function arguments() {}
		console.log(typeof arguments);
	})();
	return arguments.length;
}
console.log(outer(1, 2));
(function () {
	function arguments() {}
	arguments = 1;
	console.log(arguments, typeof arguments);
})();
