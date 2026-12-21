(function () {
	var unused;
	console.log(
		(unused = {
			a: function () {
				return this.x;
			},
			x: 20
		}).a`tag`
	);
})();
