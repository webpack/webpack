let first = 1;
var second;
(function () {
	first = function () {};
	console.log(typeof first, typeof second);
})();
