(function () {
	var object = {
		get p() {
			console.log("get-callee");
			return function () {
				return { a: 1 };
			};
		}
	};
	try {
		new (object.p().a)(console.log("argument"));
	} catch (error) {
		console.log(error.name);
	}
	try {
		object.p().a`tag${console.log("substitution")}`;
	} catch (error) {
		console.log(error.name);
	}
})();
