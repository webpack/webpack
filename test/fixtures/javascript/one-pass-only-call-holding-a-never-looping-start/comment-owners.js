/* matching outer */
(function () {
	for (var value = 5; 0;);
	console.log(value);
})();
(function () {
	for (var value = /* matching initializer */ 5; 0;);
	console.log(value);
})();
(function (arg) {
	/* nonmatching parameters */
	for (var value = 5; 0;);
	console.log(value, arg);
})(1);
(function () {
	console.log("before");
	/* nonmatching earlier call */
	for (var value = 5; 0;);
	console.log(value);
})();
