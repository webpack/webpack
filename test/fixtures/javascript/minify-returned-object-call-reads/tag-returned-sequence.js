console.log(
	(function () {
		var unused, result;
		(unused = {
			a: function () {
				result = this === undefined ? "unbound" : "bound";
			}
		}).a`tag`;
		return result;
	})()
);
