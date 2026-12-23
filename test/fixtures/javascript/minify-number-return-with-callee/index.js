(function () {
	function numeric() { return 0; }
	with ({ numeric: function () { return "0"; } }) console.log(numeric() === 0);
})();
