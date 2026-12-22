(function () {
	var object = {
		p: function () {
			return {
				a: function () {
					return this.x;
				},
				x: 22
			};
		}
	};
	console.log(object.p().a`tag`);
})();
