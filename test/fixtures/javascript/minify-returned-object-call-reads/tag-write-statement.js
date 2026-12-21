(function () {
	var unused;
	(unused = {
		a: function () {
			console.log(this.x);
		},
		x: 19
	}).a`tag`;
})();
