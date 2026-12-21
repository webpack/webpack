(function () {
	({
		a: function () {
			console.log(this.x);
		},
		x: 17
	}).a`tag`;
})();
