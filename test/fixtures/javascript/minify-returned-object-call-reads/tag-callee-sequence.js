(function () {
	var object = {
		p: function () {
			return { a: 1 };
		}
	};
	try {
		new ((console.log("callee"), object.p)().a)(console.log("argument"));
	} catch (error) {
		console.log(error.name);
	}
	try {
		(console.log("callee"), object.p)().a`tag${console.log("substitution")}`;
	} catch (error) {
		console.log(error.name);
	}
})();
