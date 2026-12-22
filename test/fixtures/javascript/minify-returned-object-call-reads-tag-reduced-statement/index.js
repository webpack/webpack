(function () {
	var object = {
		p: function () {
			return {
				a: function () {
					console.log(this.x);
				},
				x: 21
			};
		}
	};
	object.p().a`tag`;
})();
