var later = (function () {
	for (var value = 5; 0;);
	return function () {
		return value;
	};
})();
console.log(later());
