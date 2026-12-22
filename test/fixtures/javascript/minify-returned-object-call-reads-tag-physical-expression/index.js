(function () {
	console.log(
		{
			a: function () {
				return this.x;
			},
			x: 18
		}.a`tag`
	);
})();
