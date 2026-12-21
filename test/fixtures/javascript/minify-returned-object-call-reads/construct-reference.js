(function () {
	var object = {
		p: function () {
			return { a: /x/ };
		}
	};
	try {
		new (object.p().a)(console.log("argument"));
	} catch (error) {
		console.log(error.name);
	}
})();
