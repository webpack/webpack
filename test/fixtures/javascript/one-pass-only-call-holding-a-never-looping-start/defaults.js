var value = 7;
(function (read = () => value) {
	for (var value = 5; 0;);
	console.log(read(), value);
})();
